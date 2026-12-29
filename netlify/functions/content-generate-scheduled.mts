import type { Config, Context } from "@netlify/functions";
import { SECRET_HEADER } from "../../src/lib/content/secret";

// Scheduled functions stop after 30 seconds, so the API route hands the work to content-generate-background.
// That background worker plans English burst vs steady-state and generates 0–1 articles per run.
export default async (_request: Request, context: Context) => {
  // Cost kill switch: must be exactly "true". Unset/false skips OpenAI entirely (queue and keys untouched).
  const automation =
    Netlify.env.get("AI_AUTOMATION_ENABLED") ?? process.env.AI_AUTOMATION_ENABLED;
  if (automation !== "true") {
    console.log("content-generate: AI automation off (AI_AUTOMATION_ENABLED is not true); skipping.");
    return;
  }

  const secret = Netlify.env.get("GENERATION_SECRET");
  const site = context.site?.url || Netlify.env.get("URL");
  if (!secret || !site) {
    console.warn("content-generate: set GENERATION_SECRET to enable the scheduled English publisher.");
    return;
  }
  const response = await fetch(`${site}/api/content/generate`, {
    method: "POST",
    headers: { "content-type": "application/json", [SECRET_HEADER]: secret },
    body: JSON.stringify({ background: true, locale: "en", scheduled: true }),
  });
  console.log(`content-generate: ${response.status} ${await response.text()}`);
};

// Every 15 minutes, English-only. Burst: 1/run until 10_000 published EN articles (~96/day).
// Steady-state: 1/run when the last EN publish is ≥85 minutes old (≈16/day).
export const config: Config = {
  schedule: "*/15 * * * *",
};
