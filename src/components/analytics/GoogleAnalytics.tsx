"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { getGaMeasurementId, trackPageView } from "@/lib/analytics";

function AnalyticsPageViews({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialPath = useRef<string | null>(null);

  useEffect(() => {
    if (!measurementId) return;
    const search = searchParams?.toString();
    const url = search ? `${pathname}?${search}` : pathname;

    // Initial pageview is sent by gtag config (send_page_view: true).
    if (initialPath.current === null) {
      initialPath.current = url;
      return;
    }
    if (initialPath.current === url) return;
    initialPath.current = url;
    trackPageView(url);
  }, [measurementId, pathname, searchParams]);

  return null;
}

export function GoogleAnalytics() {
  const measurementId = getGaMeasurementId();
  if (!measurementId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', { send_page_view: true });
        `}
      </Script>
      <Suspense fallback={null}>
        <AnalyticsPageViews measurementId={measurementId} />
      </Suspense>
    </>
  );
}
