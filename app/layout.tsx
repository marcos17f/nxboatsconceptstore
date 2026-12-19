import type { Metadata } from "next";
import { Instrument_Serif, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { IdiomaHtml } from "@/lib/idioma";
import { SITE_URL } from "@/lib/site";

const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });
const cond = Barlow_Condensed({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-cond" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "NX Boats Concept Store | Maringá",
  description:
    "A primeira Concept Store de barcos do Brasil. Mais de 10 anos, mais de 2.000 embarcações. Conheça os modelos NX e simule seu financiamento.",
  openGraph: {
    title: "NX Boats Concept Store",
    description: "Primeira Concept Store de barcos do Brasil.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/media/hero-drone.jpg", width: 1280, height: 720, alt: "Lancha NX navegando" }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BoatDealer",
  name: "NX Boats Concept Store",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Carlos Correa Borges, 2648 - Jardim Atami",
    addressLocality: "Maringá",
    addressRegion: "PR",
    postalCode: "87060-000",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/nxboatsconceptstore/"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${cond.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <IdiomaHtml />
        {children}
      </body>
    </html>
  );
}
