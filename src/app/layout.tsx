import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site";

const TITLE = "YoFo Homes: Your Own Freedom";
const DESCRIPTION =
  "YoFo Homes: Your Own Freedom. Premium assured-rental property management: assured rent, vacancy protection, and a deposit that earns through BHuME Pay.";
const OG_DESCRIPTION =
  "Assured rent. A deposit that earns. Premium property management, insured by BHuME Pay.";
const IMAGE = "/media/hero-dusk.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e8",
  colorScheme: "light dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "YoFo Homes",
  url: SITE_URL,
  email: SUPPORT_EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" data-view="owners">
      <head>
        <link
          rel="preload"
          href="/fonts/aptos-body.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
