export const tokens = {
  colors: {
    background: "#030812",
    surface: "#091120",
    surfaceStrong: "#101b31",
    foreground: "#f4f8ff",
    muted: "#afbbce",
    accent: "#5ff9da",
    accentStrong: "#86ffe7",
    danger: "#ff8e8e",
  },
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "2.5rem",
    section: "clamp(4.5rem, 8vw, 7rem)",
  },
  typeScale: {
    eyebrow: "0.72rem",
    body: "1rem",
    lead: "1.125rem",
    headingMd: "2rem",
    headingLg: "3rem",
    hero: "clamp(3rem, 8vw, 5.75rem)",
  },
} as const;

export type Tokens = typeof tokens;