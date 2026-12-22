import { SITE } from "../groups/seo";

export function getIndexNowKey() {
  const key = process.env.INDEXNOW_KEY?.trim();
  return key && /^[a-zA-Z0-9-]{8,128}$/.test(key) ? key : null;
}

export type IndexNowResult = { submitted: boolean; count: number; status?: number; reason?: string };

export async function submitToIndexNow(urls: string[]): Promise<IndexNowResult> {
  const key = getIndexNowKey();
  if (!key) return { submitted: false, count: 0, reason: "INDEXNOW_KEY is not set." };
  const host = new URL(SITE).host;
  const urlList = [...new Set(urls.map((url) => new URL(url, SITE).href))].filter((url) => new URL(url).host === host).slice(0, 10000);
  if (!urlList.length) return { submitted: false, count: 0, reason: `No ${host} URLs to submit.` };
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      // The key file must sit at the site root; next.config.ts rewrites /<key>.txt to /api/indexnow/verify.
      body: JSON.stringify({ host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
      signal: AbortSignal.timeout(10_000),
    });
    return { submitted: response.ok, count: urlList.length, status: response.status };
  } catch (error) {
    return { submitted: false, count: urlList.length, reason: error instanceof Error ? error.message : "IndexNow request failed." };
  }
}
