import type { Metadata } from "next";
import { SITE } from "@/lib/groups/seo";
import { DEFAULT_LOCALE } from "@/lib/content/supabase";

export const SUPPORTED_LOCALES = ["en", "es"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

function absolute(path: string) {
  return path.startsWith("http") ? path : `${SITE}${path}`;
}

/** Merge hreflang into public metadata while keeping the page's own canonical. */
export function withHreflang(metadata: Metadata, paths: { en: string; es: string }): Metadata {
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      languages: {
        en: absolute(paths.en),
        es: absolute(paths.es),
        "x-default": absolute(paths.en),
      },
    },
  };
}

export function localeFromPath(path: string): SupportedLocale {
  return path === "/es" || path.startsWith("/es/") ? "es" : DEFAULT_LOCALE;
}

export function swapLocalePath(path: string, target: SupportedLocale): string {
  if (target === "es") {
    if (path === "/es" || path.startsWith("/es/")) return path;
    if (path === "/christianity" || path.startsWith("/christianity/")) return `/es${path}`;
    return `/es${path === "/" ? "" : path}`;
  }
  if (path === "/es") return "/";
  if (path.startsWith("/es/")) return path.slice(3) || "/";
  return path;
}
