import type { SupabaseClient } from "@supabase/supabase-js";
import { publishArticle, type Revalidator } from "./publish";
import { checkQuality, type DraftContent, type QualityContext, type QualityReport } from "./quality";
import { getSeedArticles } from "./store";
import { DEFAULT_LOCALE, getContentServiceClient, getSettings, isMissingContentTable } from "./supabase";
import { ctaForTopic, getTopicPillar } from "./topics";
import type { ArticleStatus, CalendarStatus, ContentArticle, ContentCalendarRow, ContentFaq, ContentSection, ContentType } from "./types";

// Runs in Next routes and in the Netlify background function, so no next/* imports.

const MAX_ATTEMPTS = 3;
const ATTEMPT_TIMEOUT_MS = 150_000;
const MIN_ATTEMPT_MS = 20_000;
const STALE_CLAIM_MS = 20 * 60_000;

export type GenerateOptions = {
  calendarId?: string;
  slug?: string;
  locale?: string;
  /** Total time allowed. Retries stop when too little is left. */
  budgetMs?: number;
  revalidate: Revalidator;
};

export type GenerateResult =
  | {
      ok: true;
      slug: string;
      calendarId: string;
      status: "pending" | "published";
      attempts: number;
      warnings: string[];
    }
  | {
      ok: false;
      code: "not_configured" | "empty_queue" | "not_found" | "conflict" | "quality" | "openai" | "database";
      error: string;
      slug?: string;
      attempts?: number;
      errors?: string[];
    };

type Failure = Extract<GenerateResult, { ok: false }>;

type ExistingArticle = { slug: string; status: ArticleStatus; content_type: ContentType };

export function generationConfigError() {
  if (!process.env.OPENAI_API_KEY) return "OPENAI_API_KEY is not set.";
  if (!getContentServiceClient()) return "SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL are required.";
  return null;
}

export async function generateContent(options: GenerateOptions): Promise<GenerateResult> {
  const configError = generationConfigError();
  const client = getContentServiceClient();
  if (configError || !client) return { ok: false, code: "not_configured", error: configError ?? "Supabase is not configured." };

  // Cron passes locale "en". Manual/admin runs may omit locale to claim the next due row in any language.
  const filterLocale = options.locale;
  const deadline = Date.now() + (options.budgetMs ?? 10 * 60_000);

  const claim = options.calendarId || options.slug
    ? await claimSpecific(client, options, filterLocale ?? DEFAULT_LOCALE)
    : await claimNext(client, filterLocale);
  if ("code" in claim) return claim;

  const { item } = claim;
  const locale = item.locale || filterLocale || DEFAULT_LOCALE;
  const seed = getSeedArticles(locale);
  const existing = await loadExisting(client, locale);
  if ("code" in existing) {
    await setCalendarStatus(client, item.id, "queued");
    return existing;
  }

  try {
    return await runItem(client, item, { locale, deadline, seed, rows: existing.rows, revalidate: options.revalidate });
  } catch (error) {
    await setCalendarStatus(client, item.id, "queued");
    return { ok: false, code: "database", slug: item.slug, error: errorMessage(error) };
  }
}

async function loadExisting(client: SupabaseClient, locale: string): Promise<{ rows: ExistingArticle[] } | Failure> {
  const { data, error } = await client.from("rtp_content_articles").select("slug, status, content_type").eq("locale", locale);
  if (error) {
    const hint = isMissingContentTable(error) ? " Run supabase/content.sql first." : "";
    return { ok: false, code: "database", error: `${error.message}.${hint}` };
  }
  return { rows: (data ?? []) as ExistingArticle[] };
}

function isLive(slug: string, seed: ContentArticle[], rows: ExistingArticle[]) {
  return seed.some((article) => article.slug === slug) || rows.some((row) => row.slug === slug && row.status === "published");
}

async function claimRow(client: SupabaseClient, item: ContentCalendarRow) {
  const { data } = await client
    .from("rtp_content_calendar")
    .update({ status: "generating", updated_at: new Date().toISOString() })
    .eq("id", item.id)
    .eq("status", item.status)
    .select("*")
    .maybeSingle();
  return data as ContentCalendarRow | null;
}

async function claimSpecific(
  client: SupabaseClient,
  options: GenerateOptions,
  locale: string,
): Promise<{ item: ContentCalendarRow } | Failure> {
  let query = client.from("rtp_content_calendar").select("*");
  query = options.calendarId ? query.eq("id", options.calendarId) : query.eq("slug", options.slug as string).eq("locale", locale);
  const { data, error } = await query.maybeSingle();
  if (error) return { ok: false, code: "database", error: error.message };
  const item = data as ContentCalendarRow | null;
  if (!item) return { ok: false, code: "not_found", error: "That item is not on the content calendar." };
  const seed = getSeedArticles(item.locale || locale);
  const existing = await loadExisting(client, item.locale || locale);
  if ("code" in existing) return existing;
  if (isLive(item.slug, seed, existing.rows)) {
    return { ok: false, code: "conflict", slug: item.slug, error: `"${item.slug}" is already published.` };
  }
  const running = item.status === "generating" && Date.now() - Date.parse(item.updated_at) < STALE_CLAIM_MS;
  const claimed = running ? null : await claimRow(client, item);
  if (!claimed) return { ok: false, code: "conflict", slug: item.slug, error: `"${item.slug}" is already being generated.` };
  return { item: claimed };
}

async function claimNext(client: SupabaseClient, locale?: string): Promise<{ item: ContentCalendarRow } | Failure> {
  // A crashed or timed-out run leaves its item in "generating". Optimistic claim below prevents double-picks.
  await client
    .from("rtp_content_calendar")
    .update({ status: "queued", updated_at: new Date().toISOString() })
    .eq("status", "generating")
    .lt("updated_at", new Date(Date.now() - STALE_CLAIM_MS).toISOString());

  const today = new Date().toISOString().slice(0, 10);
  for (let pass = 0; pass < 25; pass += 1) {
    let query = client
      .from("rtp_content_calendar")
      .select("*")
      .eq("status", "queued")
      .or(`scheduled_for.is.null,scheduled_for.lte.${today}`)
      .order("priority", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(1);
    if (locale) query = query.eq("locale", locale);
    const { data, error } = await query.maybeSingle();
    if (error) return { ok: false, code: "database", error: error.message };
    if (!data) break;
    const item = await claimRow(client, data as ContentCalendarRow);
    if (!item) continue;
    const itemLocale = item.locale || DEFAULT_LOCALE;
    const seed = getSeedArticles(itemLocale);
    const existing = await loadExisting(client, itemLocale);
    if ("code" in existing) {
      await setCalendarStatus(client, item.id, "queued");
      return existing;
    }
    if (isLive(item.slug, seed, existing.rows)) {
      await setCalendarStatus(client, item.id, "skipped");
      continue;
    }
    if (existing.rows.some((row) => row.slug === item.slug && row.status === "pending")) {
      await setCalendarStatus(client, item.id, "pending");
      continue;
    }
    return { item };
  }
  return { ok: false, code: "empty_queue", error: "No queued calendar items are due." };
}

async function setCalendarStatus(client: SupabaseClient, id: string, status: CalendarStatus) {
  await client.from("rtp_content_calendar").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
}

async function runItem(
  client: SupabaseClient,
  item: ContentCalendarRow,
  run: { locale: string; deadline: number; seed: ContentArticle[]; rows: ExistingArticle[]; revalidate: Revalidator },
): Promise<GenerateResult> {
  const { locale, seed, rows } = run;
  const settings = await getSettings();
  const published = rows.filter((row) => row.status === "published");
  const slugsOfType = (type: ContentType) =>
    new Set([
      ...seed.filter((article) => article.contentType === type).map((article) => article.slug),
      ...published.filter((row) => row.content_type === type).map((row) => row.slug),
    ]);
  const context: QualityContext = {
    takenSlugs: new Set([...seed.map((article) => article.slug), ...published.map((row) => row.slug)]),
    christianitySlugs: slugsOfType("christianity"),
    blogSlugs: slugsOfType("blog"),
  };

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt(locale) },
    { role: "user", content: userPrompt(item, seed, locale) },
  ];

  let attempts = 0;
  let lastDraft: DraftContent | null = null;
  let lastKeywords: string[] = [];
  let report: QualityReport | null = null;
  let apiError: string | null = null;

  while (attempts < MAX_ATTEMPTS) {
    const remaining = run.deadline - Date.now();
    if (attempts > 0 && remaining < MIN_ATTEMPT_MS) break;
    attempts += 1;
    const log = { calendar_id: item.id, slug: item.slug, model: settings.model, attempt: attempts, locale };
    try {
      const raw = await requestArticle(messages, item.content_type, settings.model, Math.min(ATTEMPT_TIMEOUT_MS, Math.max(remaining, 1_000)));
      const { draft, keywords } = toDraft(item, raw, seed);
      report = checkQuality(draft, context);
      lastDraft = draft;
      lastKeywords = keywords;
      apiError = null;
      await writeLog(client, {
        ...log,
        status: report.ok ? "passed" : "quality_failed",
        quality_notes: [...report.errors, ...report.warnings].join(" ") || null,
        payload: draft,
      });
      if (report.ok) break;
      messages.push(
        { role: "assistant", content: raw },
        { role: "user", content: `Rewrite the whole article and fix these problems:\n- ${report.errors.join("\n- ")}` },
      );
    } catch (error) {
      apiError = errorMessage(error);
      await writeLog(client, { ...log, status: "error", error: apiError });
      // A bad key or model name fails the same way every time and is not the item's fault.
      if (error instanceof OpenAIError && error.fatal) break;
    }
  }

  const hasPending = rows.some((row) => row.slug === item.slug && row.status === "pending");

  if (!report?.ok || !lastDraft) {
    if (apiError) {
      await setCalendarStatus(client, item.id, hasPending ? "pending" : "queued");
      return { ok: false, code: "openai", slug: item.slug, attempts, error: apiError };
    }
    if (lastDraft && !hasPending) await saveArticle(client, item, lastDraft, lastKeywords, "draft", locale);
    await setCalendarStatus(client, item.id, hasPending ? "pending" : "failed");
    return {
      ok: false,
      code: "quality",
      slug: item.slug,
      attempts,
      errors: report?.errors ?? [],
      error: `Quality checks failed after ${attempts} attempt(s).`,
    };
  }

  const saveError = await saveArticle(client, item, lastDraft, lastKeywords, "pending", locale);
  if (saveError) {
    await setCalendarStatus(client, item.id, "queued");
    return { ok: false, code: "database", slug: item.slug, attempts, error: saveError };
  }
  await saveLinks(client, lastDraft, item.topic_slug, seed, locale);
  await setCalendarStatus(client, item.id, "pending");

  const result = { ok: true as const, slug: item.slug, calendarId: item.id, attempts, warnings: [...report.warnings] };
  if (!settings.auto_publish) return { ...result, status: "pending" };

  const publish = await publishArticle(item.slug, { locale, revalidate: run.revalidate });
  if (!publish.ok) return { ...result, status: "pending", warnings: [...result.warnings, `Auto publish failed: ${publish.error}`] };
  if (publish.warning) result.warnings.push(publish.warning);
  return { ...result, status: "published" };
}

async function writeLog(client: SupabaseClient, entry: Record<string, unknown>) {
  await client.from("rtp_content_generation_log").insert(entry);
}

async function saveArticle(
  client: SupabaseClient,
  item: ContentCalendarRow,
  draft: DraftContent,
  keywords: string[],
  status: "draft" | "pending",
  locale: string,
) {
  const { error } = await client.from("rtp_content_articles").upsert(
    {
      slug: draft.slug,
      title: draft.title,
      topic_slug: item.topic_slug,
      keywords: [...new Set([item.primary_keyword, ...keywords].filter((word): word is string => Boolean(word)))],
      answer_summary: draft.answerSummary,
      intro: draft.intro,
      body_markdown: draft.bodyMarkdown,
      sections: draft.sections,
      references: draft.references,
      faq: draft.faq,
      status,
      content_type: draft.contentType,
      locale,
      author: draft.contentType === "blog" ? "Jordan Nassie" : "Read Talk Pray",
      cta: ctaForTopic(item.topic_slug),
      published_at: null,
      updated_at: new Date().toISOString(),
      source: "openai",
    },
    { onConflict: "slug,locale" },
  );
  return error?.message ?? null;
}

async function saveLinks(client: SupabaseClient, draft: DraftContent, topicSlug: string | null, seed: ContentArticle[], locale: string) {
  const internal = [...draft.bodyMarkdown.matchAll(/\]\(\/(?:es\/)?(?:christianity|blog)\/([a-z0-9-]+)/g)].map((match) => match[1]);
  const related = seed.filter((article) => topicSlug && article.topicSlug === topicSlug).slice(0, 3).map((article) => article.slug);
  const links = [
    ...[...new Set(internal)].map((to) => ({ from_slug: draft.slug, to_slug: to, link_type: "internal", locale })),
    ...related.map((to) => ({ from_slug: draft.slug, to_slug: to, link_type: "related", locale })),
  ];
  if (!links.length) return;
  await client.from("rtp_content_links").upsert(links, { onConflict: "from_slug,to_slug,link_type,locale", ignoreDuplicates: true });
}

function systemPrompt(locale: string) {
  const language =
    locale === "es"
      ? `Language: write the entire article in natural, accurate Spanish (es). Titles, summaries, sections, FAQ, keywords, and Scripture references must be Spanish (e.g. "Juan 3:16", "1 Corintios 13:4", "Isaías 53:5"). Do not mix in English except for proper names that are the same in both languages.`
      : `Language: write the entire article in clear English.`;
  return `You write for Read Talk Pray (readtalkpray.com), a network of simple, locally led Bible groups where people read the Bible, talk about it, and pray together.

${language}
Voice: warm, simple, and hopeful, like a friend who loves Jesus and the Bible. Plain words. Short paragraphs of 1 to 3 sentences. Explain any church word. Encourage action: read, talk, pray, join, start.
Theology: biblical and non-denominational. Only the Bible. Keep to historic Christian essentials. Do not argue denominational disputes, name pastors or authors, or discuss church politics. Read passages in context.
Scripture: only the KJV or WEB, which are public domain. Prefer paraphrasing and pointing to the passage ("see Acts 2:42" / "ver Hechos 2:42"). Quote only when you are certain of the exact words, and cite as (Book 1:2, WEB) or (Book 1:2, KJV). Never quote NIV, ESV, NLT, or any other translation. For Spanish articles, paraphrase in Spanish and point to the passage rather than pasting long English quotes.
Honesty: never invent statistics, stories, testimonies, quotations, or historical claims. Never name a specific group, church, venue, leader, meeting day, or meeting time.
Care: for anxiety, depression, abuse, or crisis, encourage talking with trusted people and qualified help.
Never leave placeholders such as TODO or TBD.`;
}

function userPrompt(item: ContentCalendarRow, seed: ContentArticle[], locale: string) {
  const topic = item.topic_slug ? getTopicPillar(item.topic_slug) : null;
  const localeNote = locale === "es" ? "Write every field in Spanish." : "";
  const hubPrefix = locale === "es" ? "/es/christianity" : "/christianity";
  const shared = [
    `Title: ${item.title}`,
    `Primary search keyword: ${item.primary_keyword ?? item.title}`,
    topic ? `Topic: ${topic.name}` : "",
    `Locale: ${locale}`,
    localeNote,
    item.notes ? `Editor notes: ${item.notes}` : "",
    "",
    "- answer_summary: 40 to 60 words (count them) that answer the search directly, answer first. Plain text.",
    "- references: 3 to 6 Bible references, each like \"John 3:16\" or \"John 1:1–14\", with no translation label.",
    "- faq: 3 to 5 related questions people search, each answered in 1 to 3 sentences.",
    "- keywords: 4 to 8 lowercase search phrases.",
  ];
  if (item.content_type === "christianity") {
    return [
      "Write a direct answer to a question about Christianity.",
      ...shared,
      "- intro: 1 or 2 sentences that lead into the answer without repeating answer_summary.",
      "- sections: 4 to 6 sections, each with a short heading and 2 or 3 paragraphs, 500 to 800 words in total.",
      "Do not put links or markdown in any field.",
    ].join("\n");
  }
  const linkable = seed
    .filter((article) => article.contentType === "christianity")
    .map((article) => `${hubPrefix}/${article.slug}`)
    .join(", ");
  return [
    "Write a how-to blog guide.",
    ...shared,
    "- intro: 2 or 3 short paragraphs on why this matters to the reader.",
    "- sections: 6 or 7 sections, each with a heading and a markdown body of 200 to 250 words. Use ### subsections, numbered steps, lists, and examples. The whole guide must be 1,300 to 1,600 words. Do not use # or ## headings inside a body.",
    "- conclusion: 1 or 2 short paragraphs with no links.",
    "Put the primary keyword in the first section. Do not write the FAQ or the conclusion inside sections.",
    `In one or two section bodies, link naturally to related answers using markdown, choosing only from: ${linkable || "(none yet — skip links)"}`,
  ].join("\n");
}

const text = { type: "string" };

function object(properties: Record<string, unknown>) {
  return { type: "object", additionalProperties: false, required: Object.keys(properties), properties };
}

function articleSchema(contentType: ContentType) {
  const section = contentType === "blog" ? object({ heading: text, body: text }) : object({ heading: text, paragraphs: { type: "array", items: text } });
  return object({
    answer_summary: text,
    intro: text,
    sections: { type: "array", items: section },
    references: { type: "array", items: text },
    faq: { type: "array", items: object({ question: text, answer: text }) },
    keywords: { type: "array", items: text },
    ...(contentType === "blog" ? { conclusion: text } : {}),
  });
}

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

class OpenAIError extends Error {
  fatal: boolean;
  constructor(message: string, fatal = false) {
    super(message);
    this.fatal = fatal;
  }
}

async function requestArticle(messages: ChatMessage[], contentType: ContentType, model: string, timeoutMs: number) {
  const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const response = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      model,
      messages,
      max_completion_tokens: 8000,
      response_format: { type: "json_schema", json_schema: { name: "article", strict: true, schema: articleSchema(contentType) } },
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
    const fatal = [400, 401, 403, 404].includes(response.status);
    throw new OpenAIError(`OpenAI ${response.status}: ${body?.error?.message ?? response.statusText}`, fatal);
  }
  const data = (await response.json()) as { choices?: { finish_reason?: string; message?: { content?: string | null } }[] };
  const choice = data.choices?.[0];
  if (!choice?.message?.content || choice.finish_reason === "length") {
    throw new OpenAIError("OpenAI returned an empty or cut-off article.");
  }
  return choice.message.content;
}

function str(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function list(value: unknown) {
  return Array.isArray(value) ? value : [];
}

function toDraft(item: ContentCalendarRow, raw: string, seed: ContentArticle[]) {
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    throw new OpenAIError("OpenAI did not return valid JSON.");
  }
  const answerSummary = str(data.answer_summary).replace(/\*\*/g, "");
  const intro = str(data.intro);
  const faq: ContentFaq[] = list(data.faq).map((entry) => ({
    question: str((entry as Partial<ContentFaq>).question),
    answer: str((entry as Partial<ContentFaq>).answer),
  }));
  const rawSections = list(data.sections) as { heading?: unknown; paragraphs?: unknown; body?: unknown }[];
  const references = list(data.references).map(str).filter(Boolean);
  const keywords = list(data.keywords).map((word) => str(word).toLowerCase()).filter(Boolean);

  const base = { slug: item.slug, title: item.title, contentType: item.content_type, answerSummary, intro, references, faq };

  if (item.content_type === "christianity") {
    const sections: ContentSection[] = rawSections.map((section) => ({
      heading: str(section.heading),
      paragraphs: list(section.paragraphs).map(str).filter(Boolean),
    }));
    const bodyMarkdown = [intro, ...sections.map((section) => [`## ${section.heading}`, ...section.paragraphs].join("\n\n"))].join("\n\n");
    return { draft: { ...base, sections, bodyMarkdown } satisfies DraftContent, keywords };
  }

  const christianity = seed.filter((article) => article.contentType === "christianity");
  const related =
    christianity.find((article) => article.topicSlug === item.topic_slug) ??
    christianity.find((article) => article.slug === "who-is-jesus");
  const hub = item.locale === "es" ? "/es/christianity" : "/christianity";
  const closing =
    item.locale === "es"
      ? "Lee la Biblia. Habla de ella. Ora juntos. [Busca un grupo bíblico](/#groups) cerca de ti, o [inicia uno](/app/start) con unos amigos."
      : "Read the Bible. Talk about it. Pray together. [Find a Bible group](/#groups) near you, or [start one](/app/start) with a few friends.";
  const bodyMarkdown = [
    `**${answerSummary}**`,
    intro,
    ...rawSections.map((section) => `## ${str(section.heading)}\n\n${str(section.body)}`),
    "## FAQ",
    ...faq.map((entry) => `### ${entry.question}\n\n${entry.answer}`),
    "## Conclusion",
    str(data.conclusion),
    closing + (related ? ` ${item.locale === "es" ? "Sigue explorando" : "Keep exploring"}: [${related.title}](${hub}/${related.slug}).` : ""),
  ]
    .filter(Boolean)
    .join("\n\n");
  return { draft: { ...base, sections: [], bodyMarkdown } satisfies DraftContent, keywords };
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unknown error.";
}
