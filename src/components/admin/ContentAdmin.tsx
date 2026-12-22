"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ContentArticleRow, ContentCalendarRow, ContentGenerationLogRow } from "@/lib/content/types";

type Log = Omit<ContentGenerationLogRow, "payload" | "locale">;

type ApiBody = {
  ok?: boolean;
  queued?: boolean;
  error?: string;
  errors?: string[];
  slug?: string;
  status?: string;
  warning?: string;
  warnings?: string[];
};

const PRIMARY = "inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white disabled:opacity-50";
const SECONDARY = "inline-flex h-9 items-center justify-center rounded-full border border-black/10 px-4 text-sm font-semibold text-[#142033] disabled:opacity-50";

export function ContentAdmin({
  autoPublish,
  model,
  configError,
  articles,
  calendar,
  logs,
}: {
  autoPublish: boolean;
  model: string;
  configError: string | null;
  articles: ContentArticleRow[];
  calendar: ContentCalendarRow[];
  logs: Log[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [showAll, setShowAll] = useState(false);

  const open = calendar.filter((item) => item.status !== "published");
  const visible = showAll ? open : open.slice(0, 15);

  async function send(key: string, url: string, method: string, payload: unknown, success: (body: ApiBody) => string) {
    setBusy(key);
    setMessage("");
    try {
      const response = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as ApiBody;
      if (!response.ok || body.ok === false) {
        setMessage([body.error || `Request failed (${response.status}).`, ...(body.errors ?? [])].join(" "));
      } else {
        setMessage([success(body), body.warning, ...(body.warnings ?? [])].filter(Boolean).join(" "));
      }
    } catch {
      setMessage("The request did not finish. Refresh to see what was saved.");
    }
    setBusy("");
    router.refresh();
  }

  function generate(key: string, calendarId?: string) {
    void send(key, "/api/content/generate", "POST", { calendarId, background: true }, (body) =>
      body.queued ? "Generation started. Refresh in a minute or two." : `Saved "${body.slug}" as ${body.status}.`,
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Auto publish</h2>
            <p className="mt-1 text-sm text-[#555]">
              {autoPublish ? "Articles that pass the checks go live without review." : "New articles wait here for your review."} Model: {model}.
            </p>
          </div>
          <button
            type="button"
            aria-pressed={autoPublish}
            disabled={Boolean(busy)}
            onClick={() =>
              void send("auto", "/api/content/settings", "PATCH", { autoPublish: !autoPublish }, () =>
                autoPublish ? "Auto publish is off." : "Auto publish is on.",
              )
            }
            className={`inline-flex h-12 min-w-20 items-center justify-center rounded-full px-4 text-sm font-semibold text-white ${autoPublish ? "bg-[#1976F3]" : "bg-[#98a2b3]"}`}
          >
            {autoPublish ? "On" : "Off"}
          </button>
        </div>
        <button type="button" disabled={Boolean(busy) || Boolean(configError)} onClick={() => generate("next")} className={`${PRIMARY} mt-4 w-full`}>
          {busy === "next" ? "Generating…" : "Generate next article"}
        </button>
        {configError ? <p className="mt-3 text-sm text-[#b42318]">{configError}</p> : null}
        {message ? <p className="mt-3 text-sm" role="status">{message}</p> : null}
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Waiting for review ({articles.length})</h2>
        {articles.length === 0 ? <p className="mt-2 text-sm text-[#555]">Nothing to review.</p> : null}
        <ul className="mt-3 divide-y divide-[#e6ebf2]">
          {articles.map((article) => (
            <li key={article.id} className="py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1976F3]">
                {article.status === "draft" ? "Draft · failed checks" : "Pending"} · {article.content_type}
              </p>
              <h3 className="mt-1 text-base font-semibold">{article.title}</h3>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm font-semibold text-[#52627a]">Read before publishing</summary>
                <ArticlePreview article={article} />
              </details>
              <button
                type="button"
                disabled={Boolean(busy)}
                onClick={() =>
                  void send(article.id, "/api/content/publish", "POST", { slug: article.slug, locale: article.locale }, () => `Published "${article.title}".`)
                }
                className={`${PRIMARY} mt-3`}
              >
                {busy === article.id ? "Publishing…" : "Publish"}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Calendar ({open.length} to go)</h2>
        {calendar.length === 0 ? <p className="mt-2 text-sm text-[#555]">The calendar is empty. Run supabase/content.sql to seed it.</p> : null}
        <ul className="mt-3 divide-y divide-[#e6ebf2]">
          {visible.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-[#666]">
                  {item.status} · {item.content_type} · {item.category}
                  {item.scheduled_for ? ` · from ${item.scheduled_for}` : ""}
                </p>
              </div>
              <button type="button" disabled={Boolean(busy) || Boolean(configError)} onClick={() => generate(item.id, item.id)} className={SECONDARY}>
                {busy === item.id ? "…" : "Generate"}
              </button>
              <button
                type="button"
                disabled={Boolean(busy)}
                onClick={() => {
                  const status = item.status === "queued" ? "skipped" : "queued";
                  void send(`status-${item.id}`, "/api/content/calendar", "PATCH", { id: item.id, status }, () => `Marked "${item.title}" ${status}.`);
                }}
                className={SECONDARY}
              >
                {item.status === "queued" ? "Skip" : "Requeue"}
              </button>
            </li>
          ))}
        </ul>
        {open.length > 15 ? (
          <button type="button" onClick={() => setShowAll((value) => !value)} className={`${SECONDARY} mt-3`}>
            {showAll ? "Show fewer" : `Show all ${open.length}`}
          </button>
        ) : null}
      </section>

      {logs.length ? (
        <section className="rounded-3xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Recent generation</h2>
          <ul className="mt-3 space-y-3">
            {logs.map((log) => (
              <li key={log.id} className="text-sm">
                <p className="font-semibold">
                  {log.slug} · {log.status} · attempt {log.attempt}
                </p>
                {log.error || log.quality_notes ? <p className="text-xs text-[#666]">{log.error || log.quality_notes}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function ArticlePreview({ article }: { article: ContentArticleRow }) {
  return (
    <div className="mt-3 space-y-3 rounded-2xl bg-[#f8fafc] p-4 text-sm leading-relaxed">
      <p className="font-semibold">{article.answer_summary}</p>
      <p className="whitespace-pre-wrap">{article.body_markdown}</p>
      <p className="text-[#52627a]">{(article.references ?? []).join(" · ")}</p>
      {article.content_type === "christianity"
        ? (article.faq ?? []).map((item) => (
            <div key={item.question}>
              <p className="font-semibold">{item.question}</p>
              <p>{item.answer}</p>
            </div>
          ))
        : null}
    </div>
  );
}
