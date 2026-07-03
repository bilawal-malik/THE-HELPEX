import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "THE HELPEX — Engineering Software Beyond Expectations",
  description:
    "Elite software engineering company. We build enterprise systems, AI automation, cloud infrastructure, and digital products that transform businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-[#06070A] text-white font-[family-name:var(--font-geist-sans)]">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
