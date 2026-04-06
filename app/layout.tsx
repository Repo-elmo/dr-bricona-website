import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  icons: {
    icon: "https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/FAVICONS%20DESIGN.png",
  },
  title: "Dr Bricona | Climatisation & Multi-Services au Maroc",
  description:
    "Climatisation, froid, électricité, plomberie, électroménager et piscine dans 9+ villes au Maroc. 17+ ans d'expérience. Appelez le 0631 586 800.",
  openGraph: {
    title: "Dr Bricona | Climatisation & Multi-Services au Maroc",
    description:
      "Climatisation, froid, électricité, plomberie, électroménager et piscine dans 9+ villes au Maroc. 17+ ans d'expérience. Appelez le 0631 586 800.",
    siteName: "Dr Bricona — Espoir Froid Services (EFS)",
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans text-[#0f172a] bg-[#ffffff] antialiased pt-[88px] md:pt-[80px] sm:pt-[72px]"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
