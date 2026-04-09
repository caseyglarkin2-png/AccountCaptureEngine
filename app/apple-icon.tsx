import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#050505",
          border: "8px solid #27272A",
          borderRadius: 36,
          color: "#FFFFFF",
          display: "flex",
          fontFamily: "Geist, Inter, Arial, sans-serif",
          height: "100%",
          justifyContent: "center",
          position: "relative",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", transform: "translateY(-8px)" }}>
          <span style={{ fontSize: 78, fontWeight: 800, letterSpacing: -5 }}>D</span>
          <span style={{ color: "#00FFC2", fontSize: 78, fontWeight: 900, letterSpacing: -8, marginLeft: 3 }}>?!</span>
        </div>
        <div
          style={{
            background: "rgba(0,255,194,0.88)",
            borderRadius: 999,
            bottom: 30,
            height: 8,
            position: "absolute",
            width: 96,
          }}
        />
      </div>
    ),
    size,
  );
}