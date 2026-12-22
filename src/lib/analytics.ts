export const DEFAULT_GA_MEASUREMENT_ID = "G-J8QQXT6WRM";

type GtagCommand = "js" | "config" | "event" | "set" | "consent";

type GtagFunction = (...args: [GtagCommand, ...unknown[]]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
  }
}

/** Resolve the GA4 measurement ID. Use `"off"` to disable; otherwise default to production ID. */
export function getGaMeasurementId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? DEFAULT_GA_MEASUREMENT_ID;
  const id = raw.trim();
  if (!id || id.toLowerCase() === "off") return null;
  return id;
}

function gtag(...args: [GtagCommand, ...unknown[]]) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag(...args);
}

export function trackPageView(url: string) {
  const measurementId = getGaMeasurementId();
  if (!measurementId) return;
  gtag("config", measurementId, {
    page_path: url,
    send_page_view: true,
  });
}

export function trackHostFormSubmit(params: {
  city?: string;
  state?: string;
  country?: string;
  group_type?: string;
}) {
  gtag("event", "host_form_submit", {
    city: params.city || undefined,
    state: params.state || undefined,
    country: params.country || undefined,
    group_type: params.group_type || undefined,
  });
}

export function trackStartGroupClick(params: {
  city?: string;
  state?: string;
  country?: string;
  source: string;
}) {
  gtag("event", "start_group_click", {
    city: params.city || undefined,
    state: params.state || undefined,
    country: params.country || undefined,
    source: params.source,
  });
}
