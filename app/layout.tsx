import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dwtb.dev";

const brandSans = Geist({
  variable: "--font-brand-sans",
  display: "swap",
  subsets: ["latin"],
});

const brandMono = Geist_Mono({
  variable: "--font-brand-mono",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "DWTB?! Studios | Story-led revenue systems for freight.",
  applicationName: "DWTB?! Studios",
  description:
    "Casey Larkin helps niche freight operators sharpen positioning, out-compete weaker brands, and build the assets that make buyers feel and trust yours.",
  keywords: [
    "FreightTech",
    "freight positioning",
    "logistics marketing",
    "supply chain brand strategy",
    "transportation GTM",
  ],
  creator: "DWTB?! Studios",
  publisher: "DWTB?! Studios",
  authors: [{ name: "Casey Larkin" }],
  alternates: {
    canonical: siteUrl,
  },
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  openGraph: {
    title: "DWTB?! Studios | Story-led revenue systems for freight.",
    description:
      "Freight-native positioning, sharper messaging, stronger sites, and GTM execution for freight operators that refuse to blend in.",
    type: "website",
    siteName: "DWTB?! Studios",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DWTB?! Studios - Story-led revenue systems for freight.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@dwtbstudios",
    title: "DWTB?! Studios | Story-led revenue systems for freight.",
    description:
      "Casey Larkin helps freight brands sharpen positioning, out-compete weaker brands, and build the assets that make buyers pay attention.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${brandSans.variable} ${brandMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
