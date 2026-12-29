import { NextResponse } from "next/server";
import { adminDenied } from "@/lib/content/admin-guard";
import { isAiAutomationEnabled } from "@/lib/content/automation";
import { generateContent, generationConfigError, type GenerateResult } from "@/lib/content/generate";
import { runScheduledEnglishGeneration } from "@/lib/content/scheduled-english";
import { SECRET_HEADER, hasGenerationSecret } from "@/lib/content/secret";
import { isUuid } from "@/lib/groups/text";
import { revalidatePaths } from "@/lib/seo/revalidate";

export const maxDuration = 60;

const STATUS: Record<Extract<GenerateResult, { ok: false }>["code"], number> = {
  not_configured: 503,
  empty_queue: 200,
  not_found: 404,
  conflict: 409,
  quality: 422,
  openai: 502,
  database: 500,
};

type Body = { calendarId?: string; slug?: string; locale?: string; background?: boolean; scheduled?: boolean };

export async function POST(request: Request) {
  if (!hasGenerationSecret(request)) {
    const denied = await adminDenied();
    if (denied) return denied;
  }

  let body: Body;
  try {
    const raw = await request.text();
    body = raw ? (JSON.parse(raw) as Body) : {};
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { calendarId, slug, locale, scheduled } = body;
  if (
    (calendarId !== undefined && !isUuid(String(calendarId))) ||
    (slug !== undefined && !/^[a-z0-9-]{1,120}$/.test(String(slug))) ||
    (locale !== undefined && !/^[a-z]{2}(-[A-Z]{2})?$/.test(String(locale))) ||
    (scheduled !== undefined && typeof scheduled !== "boolean")
  ) {
    return NextResponse.json({ ok: false, error: "Invalid calendarId, slug, locale, or scheduled." }, { status: 400 });
  }

  // Scheduled/cron path only — manual admin generate is not gated.
  if (scheduled && !isAiAutomationEnabled()) {
    return NextResponse.json(
      {
        ok: true,
        disabled: true,
        reason: "AI automation disabled (set AI_AUTOMATION_ENABLED=true to resume scheduled generation).",
      },
      { status: 200 },
    );
  }

  const configError = generationConfigError();
  if (configError) return NextResponse.json({ ok: false, code: "not_configured", error: configError }, { status: 503 });

  if (body.background && (await startBackgroundRun(request, { calendarId, slug, locale, scheduled }))) {
    return NextResponse.json({ ok: true, queued: true }, { status: 202 });
  }

  if (scheduled) {
    const result = await runScheduledEnglishGeneration({ revalidate: revalidatePaths, budgetMsPerArticle: 45_000 });
    if (!result.ok) {
      return NextResponse.json(result, { status: result.code === "not_configured" ? 503 : 500 });
    }
    return NextResponse.json(result, { status: 200 });
  }

  const result = await generateContent({ calendarId, slug, locale, budgetMs: 50_000, revalidate: revalidatePaths });
  return NextResponse.json(result, { status: result.ok ? 200 : STATUS[result.code] });
}

/** Long articles outlast a Netlify request, so hand them to the background function when it exists. */
async function startBackgroundRun(request: Request, payload: Omit<Body, "background">) {
  const secret = process.env.GENERATION_SECRET;
  if (!secret) return false;
  const origin = process.env.URL || new URL(request.url).origin;
  try {
    const response = await fetch(`${origin}/.netlify/functions/content-generate-background`, {
      method: "POST",
      headers: { "content-type": "application/json", [SECRET_HEADER]: secret },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    return response.status === 202;
  } catch {
    return false;
  }
}
