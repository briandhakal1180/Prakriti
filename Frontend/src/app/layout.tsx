import type { Metadata } from "next";
import { Poppins, Ibarra_Real_Nova } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SmoothScroll from "@/components/smooth-scroll";
import ParagraphReveal from "@/components/paragraph-reveal";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

const ibarra = Ibarra_Real_Nova({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-ibarra",
});

export const metadata: Metadata = {
  title: "Prakriti Osti",
  description:
    "Personal stylist and shopper offering private fashion experiences in Paris, across Europe, and online.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${ibarra.variable} h-full antialiased`}
    >
      <body id="top" className="flex min-h-full flex-col">
        <SmoothScroll />
        <ParagraphReveal />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
