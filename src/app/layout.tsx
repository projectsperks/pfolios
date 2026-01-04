import type { Metadata } from "next";
import { Inter, Poppins, Playfair_Display } from "next/font/google";
import React from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Celebrity Portfolios - Discover Rising Stars & Industry Icons",
  description: "Explore premium portfolios of actors, musicians, influencers, athletes, and public figures. Discover talent, book appearances, and connect with celebrities worldwide.",
  keywords: "celebrity portfolios, actor portfolios, musician profiles, influencer showcase, athlete portfolios, talent discovery, booking celebrities",
  openGraph: {
    title: "Celebrity Portfolios - Discover Rising Stars & Industry Icons",
    description: "Explore premium portfolios of actors, musicians, influencers, athletes, and public figures",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
