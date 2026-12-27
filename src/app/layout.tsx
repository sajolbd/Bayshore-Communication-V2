import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/mulish";
import "@fontsource-variable/mulish/wght-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/Shared/ScrollToTop";

export const metadata: Metadata = { title: "Bayshore" };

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
