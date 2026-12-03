import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

import { NavbarWrapper } from "@/components/navbar-wrapper";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono-face",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4d1506",
};

export const metadata: Metadata = {
  title: "The Trinity College Accidentals",
  description:
    "Trinity College's all-male a cappella group, singing in Hartford since 1993. Repertoire, members, performances, bookings and auditions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full ${cormorant.variable} ${instrument.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans antialiased bg-background text-foreground flex flex-col min-h-[100vh] supports-[min-height:-webkit-fill-available]:min-h-[-webkit-fill-available]"
        suppressHydrationWarning
      >
        <ThemeProvider>
          <NavbarWrapper />
          <div className="flex-grow flex flex-col">{children}</div>
          <Footer />
          <Toaster />
        </ThemeProvider>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ""} />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
