import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { JSON_LD, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, SOCIAL_DESCRIPTION } from "@/constants/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], display: "swap" });

const ogImage = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Akash Sheikh, Software Engineer" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: "Akash Sheikh" }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: { canonical: "/" },
  // Google Search Console ownership; removing this un-verifies the site.
  verification: { google: "f7XzXE_HcI3r7DX-o1S7EjRmYwrrk6Pi0Z4D_8o53_Y" },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    type: "profile",
    siteName: SITE_NAME,
    url: "/",
    title: SITE_TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [ogImage],
    locale: "en_US",
    firstName: "Akash",
    lastName: "Sheikh",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sheikh_akash25",
    creator: "@sheikh_akash25",
    title: SITE_TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

// Animated elements are server-rendered in their hidden start state, so
// visitors without JavaScript need them forced visible.
const NO_JS_CSS = `[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_JS_CSS }} />
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
