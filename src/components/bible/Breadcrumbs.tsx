import Link from "next/link";
import { SITE } from "@/lib/groups/seo";

export type Crumb = { name: string; path: string };

const HOME: Crumb = { name: "Home", path: "/" };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [HOME, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE}${crumb.path}`,
    })),
  };
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all = [HOME, ...crumbs];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#52627a]">
        {all.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-2">
            {index ? <span aria-hidden>/</span> : null}
            {index === all.length - 1 ? (
              <span aria-current="page">{crumb.name}</span>
            ) : (
              <Link href={crumb.path} className="font-semibold text-[#1976F3] hover:underline">{crumb.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
