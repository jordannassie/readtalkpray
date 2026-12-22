import { SITE } from "@/lib/groups/seo";

export const OG_SIZE = { width: 1200, height: 630 };

// Served from /og, not /api/og, because robots.txt disallows /api/ and crawlers must fetch share images.
export function ogImageUrl(title: string, label?: string) {
  const params = new URLSearchParams({ title });
  if (label) params.set("label", label);
  return `${SITE}/og?${params}`;
}
