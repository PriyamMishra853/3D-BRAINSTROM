import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SkinTypeProvider } from "@/context/SkinTypeContext";
import { ThemeModeProvider } from "@/context/ThemeModeContext";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BagDrawer } from "@/components/BagDrawer";
import { MobileQuickCta } from "@/components/MobileQuickCta";
import { SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UN'SKIP — Don't Skip Your Skin. 3 Steps. 30 Days.",
    template: "%s | UN'SKIP",
  },
  description:
    "Beginner men's skincare system for male college students. Take a 2-minute check, get a 3-step routine, inspect 3D packaging, and track 30 days.",
  openGraph: {
    title: "UN'SKIP — Don't Skip Your Skin.",
    description:
      "3 steps. 30 days. Start simple. Stay consistent. Tailored for Dry, Oily, and Normal skin.",
    type: "website",
    images: ["/renders/facewash-normal-front.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-time-mode="morning"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>
        <ThemeModeProvider>
          <SkinTypeProvider>
            <CartProvider>
              <Header />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
              <BagDrawer />
              <MobileQuickCta />
            </CartProvider>
          </SkinTypeProvider>
        </ThemeModeProvider>
      </body>
    </html>
  );
}
