import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/lib/seo/og";

function clamp(value: string | null, max: number, fallback: string) {
  const text = value?.replace(/\s+/g, " ").trim();
  if (!text) return fallback;
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const title = clamp(params.get("title"), 110, "Read the Bible. Talk about it. Pray together.");
  const label = clamp(params.get("label"), 40, "Read Talk Pray");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          background: "linear-gradient(160deg, #1d74e0 0%, #0e4ea8 100%)",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "12px 28px",
              borderRadius: 999,
              background: "#ffffff",
              color: "#1565d8",
              fontSize: 30,
            }}
          >
            {label}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 60 : 76, lineHeight: 1.12, letterSpacing: "-0.02em" }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30 }}>
          <div style={{ display: "flex" }}>Read Talk Pray</div>
          <div style={{ display: "flex", opacity: 0.85 }}>readtalkpray.com</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, headers: { "Netlify-Vary": "query" } },
  );
}
