import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { lab } from "@/data/lab";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rifadukrifat-0035.github.io/social-infrastructure-lab"),
  title: {
    default: site.labName,
    template: `%s | ${site.labName}`,
  },
  description: lab.tagline,
  openGraph: {
    title: site.labName,
    description: lab.tagline,
    type: "website",
    locale: "en_US",
    siteName: site.labName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sourceSerif.variable}`}>{children}</body>
    </html>
  );
}
