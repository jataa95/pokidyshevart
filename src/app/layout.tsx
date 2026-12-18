import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Thermometer from "@/components/Thermometer";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const mono = IBM_Plex_Mono({ subsets: ["latin", "cyrillic"], weight: ["400"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://pokidyshevart.vercel.app"),
  title: { default: "Ivan Pokidyshev — Light in the Dark", template: "%s — Ivan Pokidyshev" },
  description:
    "Ivan Pokidyshev, painter, St. Petersburg. Glowing human figures in tempera, and Light and Warmth, a thermography project that makes human warmth visible.",
  openGraph: {
    title: "Ivan Pokidyshev — Light in the Dark",
    description: "People painted as sources of light, and thermography that makes human warmth visible.",
    images: ["/images/strolls-full.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#050607", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Thermometer />
        <Reveal />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
