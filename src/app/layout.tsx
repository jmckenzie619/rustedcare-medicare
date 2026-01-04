import type { Metadata } from "next";
import { Montserrat, Open_Sans, Lato } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const lato = Lato({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "TrustedCare Medicare | Your Local San Diego Medicare Expert",
  description: "Get personalized Medicare guidance from a trusted local expert in San Diego. Free consultation, no pressure. Medicare Advantage, Supplements, and Part D plans.",
  keywords: "Medicare San Diego, Medicare agent, Medicare Advantage, Medicare Supplement, Part D, Medicare help",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${openSans.variable} ${lato.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
