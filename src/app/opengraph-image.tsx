import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name}: ${site.role}`;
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
          background: "#f6f4ef",
          color: "#17171a",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 28, color: "#0e6b5a", letterSpacing: 4, textTransform: "uppercase" }}>
          {site.name}
        </div>
        <div style={{ fontSize: 58, lineHeight: 1.15 }}>{site.headline}</div>
        <div style={{ fontSize: 26, color: "#5d5b55" }}>{site.url.replace("https://", "")}</div>
      </div>
    ),
    size,
  );
}
