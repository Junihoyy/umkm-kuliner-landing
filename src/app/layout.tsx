import type { Metadata } from "next";
import { Denk_One, Lexend, Poppins, Rock_Salt } from "next/font/google";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RestaurantJsonLd from "@/components/seo/RestaurantJsonLd";
import { siteConfig } from "@/config/site";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const denkOne = Denk_One({
  variable: "--font-denk-one",
  weight: "400",
  subsets: ["latin"],
});

const rockSalt = Rock_Salt({
  variable: "--font-rock-salt",
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Lentera Rasa | Mie Ayam Favorit Setiap Lapar",
    // Halaman lain cukup menulis title: "Menu Kami"
    template: "%s | Lentera Rasa",
  },
  description:
    "Nikmati mie ayam hangat dengan topping berlimpah dan rasa khas Lentera Rasa.",
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    title: "Lentera Rasa | Mie Ayam Favorit Setiap Lapar",
    description:
      "Mie ayam hangat dengan topping berlimpah dan rasa khas. Lihat menu, layanan catering, dan lokasi kami.",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Mie ayam Lentera Rasa" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${lexend.variable} ${denkOne.variable} ${rockSalt.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <RestaurantJsonLd />
        <Navbar />
        {/* flex-1 mendorong footer ke dasar layar di halaman yang pendek */}
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
