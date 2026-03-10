import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";

const font = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Closets — Bespoke Furniture for Modern Living",
  description: "Discover expertly crafted wardrobes, walk-in closets, and custom storage solutions delivered worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis">
      <body className={`${font.className} antialiased selection:bg-white/20 selection:text-white`}>
        <SmoothScroll>
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
