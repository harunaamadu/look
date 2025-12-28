import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner"
import { Header } from "@/components/layout/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "LOOK | Premium Fashion E-commerce",
  description:
    "Discover curated fashion collections, premium clothing, and accessories for the modern wardrobe.",
  keywords: ["fashion", "ecommerce", "clothing", "accessories", "premium"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://look-fashion.com",
    title: "LOOK | Premium Fashion E-commerce",
    description: "Discover curated fashion collections",
    siteName: "LOOK",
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
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Header />
        {children}

        <Toaster />
      </body>
    </html>
  );
}
