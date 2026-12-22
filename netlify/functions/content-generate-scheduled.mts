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

export const config: Config = {
  schedule: "0 14 * * 1-5",
};
