import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chip - Take Back Your Time",
  description: "Chip is a premium NFC poker chip that locks your distracting apps and helps you build better focus habits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#D3D3D3]`}>{children}</body>
    </html>
  );
} 