import type { Config, Context } from "@netlify/functions";
import { SECRET_HEADER } from "../../src/lib/content/secret";

// Scheduled functions stop after 30 seconds, so the API route hands the work to content-generate-background.
export default async (_request: Request, context: Context) => {
  const secret = Netlify.env.get("GENERATION_SECRET");
  const site = context.site?.url || Netlify.env.get("URL");
  if (!secret || !site) {
    console.warn("content-generate: set GENERATION_SECRET to enable the daily run.");
    return;
  }
  const response = await fetch(`${site}/api/content/generate`, {
    method: "POST",
    headers: { "content-type": "application/json", [SECRET_HEADER]: secret },
    body: JSON.stringify({ background: true }),
  });
  console.log(`content-generate: ${response.status} ${await response.text()}`);
};

// 4× daily, 7 days/week — 12:00, 17:00, 22:00, 03:00 UTC ≈ 6 AM, 11 AM, 4 PM, 9 PM CST.
export const config: Config = {
  schedule: "0 12,17,22,3 * * *",
};
