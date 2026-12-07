import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-latin-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-latin-mono",
  subsets: ["latin"],
  display: "swap",
});
const japanese = Noto_Sans_JP({
  variable: "--font-jp",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

// Prevent indexing the incomplete site. Replace in the SEO release phase.
export const metadata: Metadata = {
  title: "PDA. — Pradipa D Ahnaf",
  description: "Software engineering and web engineering portfolio.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${japanese.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
