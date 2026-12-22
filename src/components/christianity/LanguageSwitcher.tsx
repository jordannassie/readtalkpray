import Link from "next/link";

/** Compact English / Español switch for Christianity hubs — not in the site header. */
export function LanguageSwitcher({
  current,
  enHref,
  esHref,
}: {
  current: "en" | "es";
  enHref: string;
  esHref: string;
}) {
  return (
    <p className="text-sm text-[#52627a]" lang="en">
      <span className="sr-only">Language:</span>
      {current === "en" ? (
        <span className="font-semibold text-[#142033]" aria-current="true">
          English
        </span>
      ) : (
        <Link href={enHref} className="font-medium text-[#1976F3] hover:underline" hrefLang="en">
          English
        </Link>
      )}
      <span className="mx-2 text-[#98a2b3]" aria-hidden>
        ·
      </span>
      {current === "es" ? (
        <span className="font-semibold text-[#142033]" aria-current="true" lang="es">
          Español
        </span>
      ) : (
        <Link href={esHref} className="font-medium text-[#1976F3] hover:underline" hrefLang="es" lang="es">
          Español
        </Link>
      )}
    </p>
  );
}
