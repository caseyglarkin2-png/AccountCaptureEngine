import { ImageResponse } from "next/og";

export const alt = "DWTB?! Studios - Story-led revenue systems for freight.";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "linear-gradient(180deg, #020202 0%, #050505 100%)",
          color: "#ffffff",
          display: "flex",
          fontFamily: "Geist, Inter, Arial, sans-serif",
          height: "100%",
          justifyContent: "space-between",
          padding: "68px 74px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "radial-gradient(circle at top, rgba(0,255,194,0.09), transparent 42%)",
            inset: 0,
            position: "absolute",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", width: "76%" }}>
          <div style={{ alignItems: "baseline", color: "#ffffff", display: "flex", gap: 10 }}>
            <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.08em" }}>DWTB</span>
            <span style={{ color: "#00FFC2", fontSize: 34, fontWeight: 900, letterSpacing: "-0.1em" }}>?!</span>
            <span style={{ color: "#71717A", fontSize: 28, fontWeight: 500, letterSpacing: "-0.06em" }}>Studios</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 88, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 0.92 }}>
              Story-led revenue systems for freight.
            </div>
            <div style={{ color: "#00FFC2", fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em" }}>Positioning. Web. GTM.</div>
            <div style={{ color: "#A1A1AA", fontSize: 28, lineHeight: 1.35, maxWidth: 760 }}>
              Freight-native positioning, sharper messaging, stronger sites, and GTM execution for freight operators that refuse to blend in.
            </div>
          </div>
          <div style={{ color: "#A1A1AA", fontSize: 20, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Freight-native strategy. Sharper story. Stronger market presence.
          </div>
        </div>
        <div
          style={{
            alignItems: "center",
            background: "rgba(0,255,194,0.06)",
            border: "1px solid rgba(0,255,194,0.24)",
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            justifyContent: "center",
            padding: "28px 24px",
            position: "relative",
            width: "19%",
          }}
        >
          <div style={{ display: "flex", transform: "translateY(-2px)" }}>
            <span style={{ color: "#ffffff", fontSize: 74, fontWeight: 800, letterSpacing: "-0.08em" }}>D</span>
            <span style={{ color: "#00FFC2", fontSize: 74, fontWeight: 900, letterSpacing: "-0.12em", marginLeft: 2 }}>?!</span>
          </div>
          <div style={{ background: "rgba(0,255,194,0.88)", borderRadius: 999, height: 8, width: 118 }} />
          <div style={{ color: "#71717A", fontSize: 16, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase" }}>DWTB.dev</div>
        </div>
      </div>
    ),
    size,
  );
}