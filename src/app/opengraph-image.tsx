import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = siteConfig.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social sharing image — replace with a static file if preferred. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#07130F",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(184,255,101,0.25), transparent 45%)",
          color: "#F4F7F4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: 4 }}>
          {siteConfig.brand}
          <span style={{ color: "#B8FF65" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 900, lineHeight: 1, letterSpacing: -2 }}>
            VISUAL STORIES.
          </div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 900, lineHeight: 1.05, color: "#B8FF65" }}>
            POWERFUL IMPACT.
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "#A2B3A8" }}>
            {siteConfig.brand} — Video Editor & AI Video Creator
          </div>
        </div>
      </div>
    ),
    size,
  );
}
