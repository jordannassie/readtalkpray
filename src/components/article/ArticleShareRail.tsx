"use client";

import type { ReactNode } from "react";
import { Check, Link2, MessageCircle, Share2 } from "lucide-react";
import { useClipboardCopy } from "@/components/app/CopyButton";

type ArticleShareRailProps = {
  url: string;
  title: string;
  /** Vertical sticky rail for desktop; horizontal compact row for mobile. */
  layout: "vertical" | "horizontal";
  className?: string;
};

const btnBase =
  "relative grid h-11 w-11 place-items-center rounded-full border border-[#d5deea] bg-white text-[#142033] transition-colors duration-150 hover:border-[#1976F3] hover:text-[#1976F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976F3] active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden className="fill-current">
      <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V3h-2.1C12.4 3 11 4.4 11 6.2v2.3H9v2.7h2V21h3.5v-9.8h2.3l.5-2.7h-2.8z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden className="fill-current">
      <path d="M18.9 3H22l-7.1 8.1L23 21h-6.3l-4.9-6.4L6.1 21H3l7.6-8.7L1 3h6.5l4.4 5.8L18.9 3zm-1.1 16.2h1.7L6.3 4.7H4.5l13.3 14.5z" />
    </svg>
  );
}

function ShareAction({
  label,
  onClick,
  href,
  children,
  success,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  children: ReactNode;
  success?: boolean;
}) {
  const spoken = success ? "Copied" : label;
  const className = `${btnBase} ${success ? "border-[#16A34A] text-[#16A34A]" : ""}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={spoken} title={spoken} className={className}>
      {children}
      {success ? (
        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-[#142033] px-2 py-1 text-[11px] font-semibold text-white shadow-sm">
          Copied
        </span>
      ) : null}
    </button>
  );
}

export function ArticleShareRail({ url, title, layout, className = "" }: ArticleShareRailProps) {
  const { phase, copy } = useClipboardCopy();
  const copied = phase === "copied";

  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const smsHref = `sms:?&body=${encodeURIComponent(`${title}\n${url}`)}`;

  async function copyLink() {
    await copy(url);
  }

  async function nativeShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Dismissed or unavailable — fall through to copy.
      }
    }
    await copyLink();
  }

  const buttons = (
    <>
      <ShareAction label="Copy link" onClick={() => void copyLink()} success={copied}>
        <span className="relative grid place-items-center">
          <Link2
            size={16}
            aria-hidden
            className={`motion-safe:transition motion-safe:duration-200 ${copied ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}
          />
          <Check
            size={16}
            aria-hidden
            className={`pointer-events-none absolute text-[#16A34A] motion-safe:transition motion-safe:duration-200 ${copied ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
          />
        </span>
      </ShareAction>
      <ShareAction label="Share on Facebook" href={facebookHref}>
        <FacebookIcon />
      </ShareAction>
      <ShareAction label="Share on X" href={xHref}>
        <XIcon />
      </ShareAction>
      <ShareAction label="Share by text" href={smsHref}>
        <MessageCircle size={16} aria-hidden />
      </ShareAction>
      <ShareAction label="Share" onClick={() => void nativeShare()}>
        <Share2 size={16} aria-hidden />
      </ShareAction>
    </>
  );

  if (layout === "horizontal") {
    return (
      <div className={`flex flex-wrap items-center gap-2 ${className}`} role="group" aria-label="Share this article">
        {buttons}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center gap-2.5 ${className}`}
      role="group"
      aria-label="Share this article"
    >
      {buttons}
    </div>
  );
}

/** Desktop sticky left rail beside article body. Place a horizontal `ArticleShareRail` in children for mobile. */
export function ArticleShareLayout({
  url,
  title,
  children,
}: {
  url: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="lg:grid lg:grid-cols-[3rem_minmax(0,1fr)] lg:gap-6 xl:gap-8">
      <aside className="relative hidden lg:block" aria-label="Share">
        <ArticleShareRail url={url} title={title} layout="vertical" className="lg:sticky lg:top-28" />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
