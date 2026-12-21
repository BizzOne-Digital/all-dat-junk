import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, localBusinessJsonLd } from "@/components/shared/JsonLd";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { MobileBookBar } from "@/components/shared/BrandSections";
import { business } from "@/data/business";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "All Dat Junk | Junk Removal & Dump Trailer Rentals in Southeast Louisiana",
    template: "%s | All Dat Junk",
  },
  description:
    "All Dat Junk provides dump trailer rentals, junk removal, demolition, and property cleanouts across Southeast Louisiana, including the Northshore and Southshore.",
  applicationName: business.name,
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
    images: [{ url: "/images/home-hero-dump-trailer-desktop.webp", width: 2400, height: 1200, alt: "All Dat Junk dump trailer" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101110",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-orange focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <JsonLd data={localBusinessJsonLd()} />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBookBar />
        </MotionProvider>
      </body>
    </html>
  );
}
