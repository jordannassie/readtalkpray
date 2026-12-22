const APP_PATHS = new Set([
  "/app",
  "/app/groups",
  "/app/start",
  "/app/group",
  "/app/me",
  "/app/bible",
  "/app/admin",
  "/dashboard",
  "/start",
  "/admin",
  "/leader",
  "/csv",
  "/dashboard/leads",
  "/login/update-password",
]);

export function safeAppReturnPath(value: string | null) {
  if (!value) return null;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) return null;
  const [path, query] = value.split("#")[0]?.split("?") ?? [];
  if (!path || path.includes("..")) return null;
  const bibleChapter = path.match(/^\/app\/bible\/([a-z0-9]+(?:-[a-z0-9]+)*)\/([1-9]\d{0,2})$/);
  if (bibleChapter) return path;
  if (!APP_PATHS.has(path)) return null;
  if (!query) return path;
  const incoming = new URLSearchParams(query);
  const kept = new URLSearchParams();
  if (path === "/app/start") {
    for (const key of ["application", "group"] as const) {
      const item = incoming.get(key);
      if (item && /^[0-9a-f-]{36}$/i.test(item)) kept.set(key, item);
    }
    const city = sanitizePlaceParam(incoming.get("city"), 80);
    const state = sanitizePlaceParam(incoming.get("state"), 40);
    const country = sanitizePlaceParam(incoming.get("country"), 60);
    if (city) kept.set("city", city);
    if (state) kept.set("state", state);
    if (country) kept.set("country", country);
  } else if (path === "/app/group") {
    const item = incoming.get("id");
    if (item && /^[0-9a-f-]{36}$/i.test(item)) kept.set("id", item);
  }
  const suffix = kept.toString();
  return suffix ? `${path}?${suffix}` : path;
}

function sanitizePlaceParam(value: string | null, max: number) {
  if (!value) return "";
  const trimmed = value.trim().slice(0, max);
  if (!trimmed || !/^[\p{L}\p{N} .'-]+$/u.test(trimmed)) return "";
  return trimmed;
}

export function safeLeadsReturnPath(value: string | null) {
  return safeAppReturnPath(value);
}

export function publicRequestOrigin(request: Request) {
  const current = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || request.headers.get("host")?.split(",")[0]?.trim();
  if (host && host !== current.host && !host.endsWith(".netlify.app")) {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || (host.startsWith("localhost") ? "http" : "https");
    return `${proto}://${host}`;
  }
  const primary = process.env.URL;
  if (process.env.CONTEXT === "production" && primary && current.hostname.endsWith(".netlify.app")) {
    return new URL(primary).origin;
  }
  return current.origin;
}
