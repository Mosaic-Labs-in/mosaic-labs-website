import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Shippori_Mincho } from "next/font/google";
import { ConsultationProvider } from "@/components/Consultation";
import { EasterEggs } from "@/components/EasterEggs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteEffects } from "@/components/SiteEffects";
import "./globals.css";

const display = Shippori_Mincho({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Mosaic Labs | Where data finds structure",
  description:
    "Mosaic Labs is a data-as-a-service company in Ahmedabad. You bring the problem, we build the data: custom, structured, traceable datasets for AI, analytics and business intelligence.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f1f3f6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {/* Without JS nothing would ever reveal. */}
        <noscript>
          <style>{`[data-reveal],[data-stagger]>*{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <ConsultationProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ConsultationProvider>

        <SiteEffects />
        <EasterEggs />
      </body>
    </html>
  );
}
