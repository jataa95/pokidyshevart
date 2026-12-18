import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin", "latin-ext"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://pokidyshevart.vercel.app"),
  title: {
    default: "Ivan Pokidyshev | Painter · Light and Warmth",
    template: "%s | Ivan Pokidyshev",
  },
  description:
    "Paintings and thermography by St. Petersburg artist Ivan Pokidyshev: glowing human figures in tempera, and the Light and Warmth project, which makes human warmth visible.",
  openGraph: {
    title: "Ivan Pokidyshev | Painter · Light and Warmth",
    description: "Glowing human figures in tempera, and thermography that makes human warmth visible.",
    images: ["/images/strolls-full.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b141a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
