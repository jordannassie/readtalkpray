import type { Context } from "@netlify/functions";
import { isAiAutomationEnabled } from "../../src/lib/content/automation";
import { generateContent } from "../../src/lib/content/generate";
import { runScheduledEnglishGeneration } from "../../src/lib/content/scheduled-english";
import { SECRET_HEADER, hasGenerationSecret } from "../../src/lib/content/secret";

// The "-background" file name gives this function a 15 minute limit and an immediate 202 response.
// It returns normally on failure: a thrown error would make Netlify run the generation again.
export default async (request: Request, context: Context) => {
  if (request.method !== "POST" || !hasGenerationSecret(request)) {
    console.warn("content-generate: rejected a request without the generation secret.");
    return new Response(null, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as {
    calendarId?: string;
    slug?: string;
    locale?: string;
    scheduled?: boolean;
  };
  const site = context.site?.url || Netlify.env.get("URL");

  const revalidate = async (paths: string[]) => {
    const response = await fetch(`${site}/api/revalidate`, {
      method: "POST",
      headers: { "content-type": "application/json", [SECRET_HEADER]: Netlify.env.get("GENERATION_SECRET") ?? "" },
      body: JSON.stringify({ paths }),
    });
    if (!response.ok) throw new Error(`/api/revalidate returned ${response.status}`);
  };

  if (body.scheduled) {
    if (!isAiAutomationEnabled()) {
      console.log("content-generate-scheduled: AI automation off; skipping OpenAI.");
      return new Response(null, { status: 200 });
    }
    const result = await runScheduledEnglishGeneration({ revalidate });
    console.log("content-generate-scheduled:", JSON.stringify(result));
    return new Response(null, { status: 200 });
  }

  const result = await generateContent({
    calendarId: body.calendarId,
    slug: body.slug,
    locale: body.locale,
    budgetMs: 12 * 60_000,
    revalidate,
  });
  console.log("content-generate:", JSON.stringify(result));
  return new Response(null, { status: 200 });
};
