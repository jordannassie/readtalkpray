import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StatsDashboard } from "@/components/stats/StatsDashboard";
import { SITE } from "@/lib/groups/seo";
import { loadStatsSnapshot } from "@/lib/stats/load";

export const dynamic = "force-dynamic";

const TITLE = "Live Stats · Read Talk Pray";
const DESCRIPTION =
  "Public Google Analytics and content growth stats for Read Talk Pray — traffic, ministry impact, and progress toward 10,000 English articles.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE}/stats` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/stats`,
    siteName: "Read Talk Pray",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function StatsPage() {
  const initial = await loadStatsSnapshot();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#142033]">
      <SiteHeader />
      <main>
        <StatsDashboard initial={initial} />
      </main>
      <SiteFooter />
    </div>
  );
}
