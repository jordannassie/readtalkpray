import Link from "next/link";
import { ContentAdmin } from "@/components/admin/ContentAdmin";
import { getSessionAdmin } from "@/lib/auth/admin";
import { generationConfigError } from "@/lib/content/generate";
import { getSettings, listArticlesByStatus, listCalendar, listRecentGenerationLogs } from "@/lib/content/supabase";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const session = await getSessionAdmin();
  if (!session.user) return null;
  if (!session.admin) {
    return (
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Admin access needed</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#555]">Signed in as {session.user.email}. Signing up does not make an account an admin.</p>
      </section>
    );
  }

  const [settings, articles, calendar, logs] = await Promise.all([
    getSettings(),
    listArticlesByStatus(["pending", "draft"]),
    listCalendar(),
    listRecentGenerationLogs(10),
  ]);
  const setupError = calendar.missing ? "The content tables are not installed yet. Run supabase/content.sql in the Supabase SQL editor." : calendar.error;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">Content</h1>
        <Link href="/app/admin" className="inline-flex h-11 items-center text-sm font-semibold text-[#1976F3]">Review</Link>
      </div>
      <div className="mt-6">
        <ContentAdmin
          autoPublish={settings.auto_publish}
          model={settings.model}
          configError={setupError ?? generationConfigError()}
          articles={articles}
          calendar={calendar.items}
          logs={logs}
        />
      </div>
    </div>
  );
}
