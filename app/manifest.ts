import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DWTB?! Studios",
    short_name: "DWTB?!",
    description: "Freight-native positioning, sharper messaging, stronger sites, and GTM execution for freight operators that refuse to blend in.",
    background_color: "#050505",
    theme_color: "#050505",
    display: "standalone",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}