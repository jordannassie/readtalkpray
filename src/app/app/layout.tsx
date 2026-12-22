import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { loadAccount } from "@/lib/auth/account";
import { googleAvatar } from "@/lib/auth/profile";
import { safeAppReturnPath } from "@/lib/auth/return-path";
import { ownsGroup } from "@/lib/groups/ownership";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "App · Read Talk Pray",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  themeColor: "#1976F3",
  viewportFit: "cover",
};

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const account = await loadAccount();
  if (!account.configured) return <main className="mx-auto max-w-lg px-5 py-16">Supabase is not configured.</main>;
  if (!account.user) {
    const path = safeAppReturnPath((await headers()).get("x-rtp-path")) ?? "/app";
    const fromCityStart = path.startsWith("/app/start") && /[?&](city|state)=/.test(path);
    redirect(`${fromCityStart ? "/signup" : "/login"}?next=${encodeURIComponent(path)}`);
  }
  return (
    <AppShell
      name={account.profile.full_name}
      email={account.user.email ?? ""}
      photoUrl={account.profile.photo_url || googleAvatar(account.user)}
      userId={account.user.id}
      isAdmin={account.admin}
      hasGroup={ownsGroup(account.applications, account.groups)}
    >
      {children}
    </AppShell>
  );
}
