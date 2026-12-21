import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { description, profile, siteUrl } from "@/lib/data";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollExtras from "@/components/scroll-extras";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sora", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

const title = `${profile.name} | Associate Software Engineer at Byte Innovations`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.shortName}` },
  description,
  applicationName: profile.shortName,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "MD. Nazmus Sadat Numan",
    "Sadat Numan",
    "Nazmus Sadat Numan",
    "Associate Software Engineer",
    "Byte Innovations",
    "Software Engineer Bangladesh",
    "Full-stack developer Dhaka",
    "Next.js developer",
    "NestJS",
    "Laravel",
    "Expert ATS",
    "SHOCHOL HRMS",
    "AIUB",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_US",
    firstName: "Nazmus Sadat",
    lastName: "Numan",
    username: "sadatnuman",
    // Share preview for LinkedIn, Facebook, WhatsApp, Instagram DMs, Slack, X (1200x630 JPEG, ~95 KB).
    images: [
      {
        url: "/og-image.jpg",
        secureUrl: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "MD. Nazmus Sadat Numan, Associate Software Engineer at Byte Innovations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@sadat_numan2003",
    images: [{ url: "/og-image.jpg", alt: "MD. Nazmus Sadat Numan, Associate Software Engineer at Byte Innovations" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0f1424",
  width: "device-width",
  initialScale: 1,
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JavaScript runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        <a
          href="#main"
          className="sr-only z-[70] rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <ScrollExtras />
        <Navbar />
        {children}
        <Footer />
      </body>
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
