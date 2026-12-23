import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  metadataBase: new URL("https://www.nilelifetrip.com"),
  title: {
    default: "Nile Life Trip | Day Tours, Half-Day Tours & Nile Dinner Cruises",
    template: "%s | Nile Life Trip",
  },
  description: "Private day tours and half-day tours in Cairo, Giza, Alexandria and Fayoum, plus Nile dinner cruises. Local guide, hotel pickup and WhatsApp confirmation.",
  keywords: ["Egypt day tours", "Cairo day tour", "Giza pyramids tour", "Alexandria day tour", "Fayoum day trip", "Nile dinner cruise", "half day tour Cairo", "private tour Egypt"],
  openGraph: {
    type: "website",
    siteName: "Nile Life Trip",
    title: "Nile Life Trip | See Egypt in One Perfect Day",
    description: "Private day tours, half-day tours and Nile dinner cruises in Cairo, Giza, Alexandria and Fayoum.",
    images: ["/giza-pyramids.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nile Life Trip | See Egypt in One Perfect Day",
    description: "Private day tours, half-day tours and Nile dinner cruises in Egypt.",
    images: ["/giza-pyramids.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    languages: { en: "/", es: "/es", fr: "/fr", ru: "/ru", tr: "/tr", de: "/de", "x-default": "/" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        </body>
    </html>
  );
}
