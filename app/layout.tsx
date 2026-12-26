import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { PortfolioRuntime } from "@/components/portfolio/runtime";

import { portfolio } from "@/content/portfolio";
import { brandKeywords, serviceKeywords, site, siteUrl } from "@/content/seo";

const funnel = localFont({ src: "../public/fonts/FunnelDisplay.ttf", variable: "--font-funnel", display: "swap", weight: "300 800" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | SEO, Branding & Converting Websites`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...brandKeywords, ...serviceKeywords],
  authors: [{ name: portfolio.founder.name, url: siteUrl }],
  creator: portfolio.founder.name,
  publisher: site.name,
  applicationName: site.name,
  category: "marketing",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} | SEO, Branding & Converting Websites`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | SEO, Branding & Converting Websites`,
    description: site.description,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#365de6",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${siteUrl}/#person` },
    inLanguage: "en-IN",
  },
  person: {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: portfolio.founder.name,
    jobTitle: portfolio.title,
    description: site.description,
    email: `mailto:${site.email}`,
    telephone: "+91 90254 21149",
    url: siteUrl,
    sameAs: site.socials.map((s) => s.url),
    knowsAbout: site.services,
    worksFor: { "@type": "Organization", name: "Zyra Digitals", url: "https://www.zyradigitals.com/" },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.addressCountry,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={funnel.variable}>
        <a className="skip-link" href="#main">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.website) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.person) }}
        />
        <PortfolioRuntime>{children}</PortfolioRuntime>

      </body>
    </html>
  );
}
