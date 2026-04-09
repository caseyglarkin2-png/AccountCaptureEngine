import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#050505",
          border: "2px solid #27272A",
          borderRadius: 7,
          color: "#FFFFFF",
          display: "flex",
          fontFamily: "Geist, Inter, Arial, sans-serif",
          height: "100%",
          justifyContent: "center",
          position: "relative",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", transform: "translateY(-1px)" }}>
          <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: -1.2 }}>D</span>
          <span style={{ color: "#00FFC2", fontSize: 15, fontWeight: 900, letterSpacing: -2.1, marginLeft: 1 }}>?!</span>
        </div>
        <div
          style={{
            background: "rgba(0,255,194,0.88)",
            borderRadius: 999,
            bottom: 4,
            height: 2,
            position: "absolute",
            width: 18,
          }}
        />
      </div>
    ),
    size,
  );
}