import type { Metadata } from "next";
import { Denk_One, Lexend, Poppins, Rock_Salt } from "next/font/google";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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
  title: "Lentera Rasa | Mie Ayam Favorit Setiap Lapar",
  description:
    "Nikmati mie ayam hangat dengan topping berlimpah dan rasa khas Lentera Rasa.",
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
        <Navbar />
        {/* flex-1 mendorong footer ke dasar layar di halaman yang pendek */}
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
