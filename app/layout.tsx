import type { Metadata, Viewport } from "next";
export const viewport: Viewport = { themeColor: "#062a4a", width: "device-width", initialScale: 1 };
import "./globals.css";
const description =
  "RadarSeq combines cutting-edge AI with deep financial insight to help you predict, prevent and manage risk across your business.";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const metadata: Metadata = {
  metadataBase: new URL("https://radarseq.ai"),
  title: "RadarSeq — Temporal Risk Intelligence",
  description,
  applicationName: "RadarSeq",
  keywords: ["RadarSeq", "temporal risk intelligence", "customer churn", "loan risk", "fraud and AML monitoring", "explainable AI", "early warning"],
  authors: [{ name: "RadarSeq" }],
  creator: "RadarSeq",
  publisher: "RadarSeq",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: `${basePath}/favicon.svg`, shortcut: `${basePath}/favicon.svg` },
  manifest: `${basePath}/site.webmanifest`,
  openGraph: {
    title: "RadarSeq — Temporal Risk Intelligence",
    description: "Predict risk early, prevent losses and retain customers. RadarSeq reads how behaviour changes over time and turns it into clear early warnings.",
    type: "website",
    url: "/",
    siteName: "RadarSeq",
    locale: "en_GB",
    images: [{ url: `${basePath}/images/original/img-7b7fc9dea6.jpg`, width: 1280, height: 853, alt: "London skyline at dusk with The Shard and the River Thames" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RadarSeq — Temporal Risk Intelligence",
    description,
    images: [`${basePath}/images/original/img-7b7fc9dea6.jpg`],
  },
};
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "RadarSeq", url: "https://radarseq.ai/", email: "info@radarseq.ai", logo: "https://radarseq.ai/favicon.svg" },
    { "@type": "WebSite", name: "RadarSeq", url: "https://radarseq.ai/", description },
  ],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href={`${basePath}/images/original/img-7b7fc9dea6.jpg`} fetchPriority="high" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
