"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { trackStartGroupClick } from "@/lib/analytics";

type Props = {
  href: ComponentProps<typeof Link>["href"];
  source: string;
  city?: string;
  state?: string;
  country?: string;
  className?: string;
  children: ReactNode;
};

/** Primary “Start a Group” CTA with GA4 conversion event. */
export function StartGroupLink({ href, source, city, state, country, className, children }: Props) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackStartGroupClick({ city, state, country, source })}
    >
      {children}
    </Link>
  );
}
