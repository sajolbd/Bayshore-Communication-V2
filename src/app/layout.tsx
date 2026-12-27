import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/mulish";
import "@fontsource-variable/mulish/wght-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/Shared/ScrollToTop";

const siteUrl = "https://bayshorecommunicationv2.vercel.app";
const siteTitle =
  "Bayshore Communication | Web Development, SEO & AI Growth Agency";
const siteDescription =
  "Bayshore Communication builds fast websites, custom software, SEO and AI search growth systems for clinics, law firms and growing businesses from Tampa, FL.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Bayshore Communication",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bayshore Communication — Websites, SEO & AI that bring in business.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
