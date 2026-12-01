import { ImageResponse } from "next/og";

export const alt = "AP UI: interface parts, ready to ship";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card generated at build time. Matches the site's dark palette. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#050506",
        color: "#f6f3ec",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background:
              "radial-gradient(circle at 35% 30%, #ffffff, #8fb8ff 45%, #1b2438)",
          }}
        />
        AP UI
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          Interface parts,
          <br />
          ready to ship.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "rgba(246,243,236,0.6)" }}>
          Accessible React components for Next.js and Tailwind. Copy them in and
          own the code.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 24,
          color: "rgba(246,243,236,0.45)",
        }}
      >
        npx ap-ui add button
      </div>
    </div>,
    { ...size },
  );
}
