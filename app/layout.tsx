import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import { site } from "@/lib/site";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const verification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  robots: site.isLive ? { index: true, follow: true } : { index: false, follow: false },
  verification: verification ? { google: verification } : undefined,
};

export const viewport: Viewport = { themeColor: "#0f172a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body className="antialiased">
        {!site.isLive && (
          <p className="bg-gold px-4 py-1.5 text-center text-xs font-bold text-navy">
            Website contoh (demo) oleh SUDRAJAT.DEV — bisnis, tim, harga, ulasan, dan angka bersifat fiktif.
          </p>
        )}
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
