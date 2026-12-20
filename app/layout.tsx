import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ConsultationProvider } from "@/components/Consultation";
import { EasterEggs } from "@/components/EasterEggs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SiteEffects } from "@/components/SiteEffects";
import { BASE_URL, HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import "./globals.css";

// The original site's type: Plus Jakarta Sans for headings, Inter for text.
const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  openGraph: { siteName: "Mosaic Labs", images: [OG_IMAGE] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f5f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": ORG_ID,
              name: "Mosaic Labs",
              url: BASE_URL,
              logo: `${BASE_URL}/icon.png`,
              description:
                "Mosaic Labs helps AI companies and businesses collect, clean, annotate, evaluate and structure real-world data into reliable, model-ready datasets.",
              email: "mosaiclabs17@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Ahmedabad",
                addressRegion: "Gujarat",
                addressCountry: "IN",
              },
              sameAs: [
                "https://x.com/Mosaic__Labs",
                "https://www.linkedin.com/company/mosaic-labs-in/",
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              url: `${BASE_URL}/`,
              name: "Mosaic Labs",
              alternateName: ["MosaicLabs", "mosaiclabs.in"],
              publisher: { "@id": ORG_ID },
            },
          ]}
        />
        {/* Without JS nothing would ever reveal. */}
        <noscript>
          <style>{`[data-reveal],[data-stagger]>*{opacity:1 !important;transform:none !important}.journey-track{height:auto !important}.journey-stage{position:relative !important}`}</style>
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
