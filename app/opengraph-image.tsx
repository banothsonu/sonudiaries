import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Default social sharing image for every page (1200×630).
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#faf8f4",
          color: "#111111",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#625b52" }}>
          sonudiaries.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, lineHeight: 1.02, letterSpacing: -2 }}>{site.tagline}</div>
          <div style={{ display: "flex", marginTop: 28, height: 6, width: 160, background: "#d9ccb5" }} />
        </div>
      </div>
    ),
    size,
  );
}
