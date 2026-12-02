import { Logo } from "@/components/brand/Logo";
import { StoreBadges } from "@/components/layout/SiteFooter";
import { APP_TAGLINE } from "@/lib/appLinks";

export function AppCard() {
  return (
    <aside
      aria-label="Get the Read Talk Pray app"
      className="my-8 overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#1565d8_0%,#1976F3_45%,#3d9bff_100%)] p-6 text-white shadow-[0_18px_40px_-24px_rgba(25,118,243,0.9)] sm:p-7"
    >
      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="rounded-2xl bg-white/15 p-3">
            <Logo invert width={56} />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight sm:text-xl">Get the Read Talk Pray app</p>
            <p className="mt-1 text-sm text-white/90 sm:text-base">{APP_TAGLINE}</p>
          </div>
        </div>
        <StoreBadges />
      </div>
    </aside>
  );
}
