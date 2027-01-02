import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { defaultSocialImage, sharedOpenGraph } from "./content/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://getfawnly.com"),
  title: { default: "Fawnly — Calm Step Counter & Walking App for iPhone", template: "%s — Fawnly" },
  description: "Fawnly is a free step counter for iPhone with cute themes, widgets, and a daily goal. See your Apple Health steps and record walks. No ads, no account, no watch.",
  keywords: ["step counter for iPhone", "step tracker for iPhone", "walking tracker app", "Apple Health step tracker", "walk recording app", "daily step goal app", "walking progress tracker", "pedometer", "private route tracker"],
  category: "health and fitness",
  applicationName: "Fawnly",
  itunes: { appId: "6783288513" },
  alternates: { canonical: "https://getfawnly.com/" },
  openGraph: { ...sharedOpenGraph, title: "Fawnly — Calm Step Counter & Walking App for iPhone", description: "See your Apple Health activity, record outdoor walks, keep private routes, and follow richer progress in a calm, local-first app.", url: "https://getfawnly.com/", images: [defaultSocialImage] },
  twitter: { card: "summary_large_image", title: "Fawnly — Calm Step Counter & Walking App for iPhone", description: "Walk gently. Track beautifully—with Apple Health activity, outdoor recordings, private routes, widgets, and expressive themes.", images: [defaultSocialImage.url] },
  verification: { other: { "p:domain_verify": "8cd647c51712e98c3dd5c28f6f7349df" } },
  appleWebApp: { capable: true, title: "Fawnly", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48" }, { url: "/images/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${bricolage.variable} ${manrope.variable}`}><body><Header />{children}<Footer /></body></html>;
}
