import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { SkinTypeProvider } from "@/context/SkinTypeContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UN'SKIP — Skip the Confusion. Not the Care.",
    template: "%s | UN'SKIP",
  },
  description:
    "A beginner skincare system for male college students. Six clear products across Dry, Oily, and Normal skin.",
  openGraph: {
    title: "UN'SKIP — Skip the Confusion. Not the Care.",
    description:
      "Your first skincare routine starts here. Know what to use, when to use it, and how.",
    type: "website",
    images: ["/renders/facewash-normal.webp"],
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
      className={`${spaceGrotesk.variable} ${manrope.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>
        <SkinTypeProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SkinTypeProvider>
      </body>
    </html>
  );
}
