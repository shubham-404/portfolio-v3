import type { Metadata, Viewport } from "next";
import Script from "next/script";
import profile from "../data/profile.json";
import social from "../data/social.json";
import "./tailwind.css";
import "./globals.css";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || profile.origin;
const description =
  "Software engineering, AI systems and the decisions behind the projects by Shubham Kumar Singh. Explore the work beneath the surface.";
export const viewport: Viewport = {
  themeColor: "#151b1d",
  width: "device-width",
  initialScale: 1,
};
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Shubh - Under the Surface", template: "%s | Shubh" },
  description,
  applicationName: "Shubh - Under the Surface",
  alternates: { canonical: "/" },
  keywords: [
    "Shubham Kumar Singh",
    "Shubh",
    "software engineer",
    "AI",
    "web engineering",
    "portfolio",
    "KnowledgePulse",
    "Utsav",
    "shubham 404"
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shubh",
    url: "/",
    title: "Shubh - Under the Surface",
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shubh, software engineering and AI systems portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubh - Under the Surface",
    description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/images/favicon.webp", type: "image/webp" },
    ],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};
const sameAs = social.filter((x) => x.url).map((x) => x.url);
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: "Shubh",
  description: profile.bio,
  url: siteUrl,
  jobTitle: "Software engineer",
  sameAs,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <noscript>
          <style>{`.intro-cover,.scene-curtain{display:none!important}`}</style>
        </noscript>
        {children}
        <Script src="/interaction.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
