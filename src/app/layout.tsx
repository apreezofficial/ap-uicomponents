import type { Metadata } from "next";
import { Inter, Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./nav-hero.css";
import "./sections.css";
import "./pages.css";
import "./wall.css";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ui.apcodesphere.xyz";
const TITLE = "AP UI — Interface parts, ready to ship.";
const DESCRIPTION =
  "Accessible, themeable React components for Next.js and Tailwind. Copy the parts you need into your repo and own the code.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "AP UI",
  authors: [{ name: "AP UI" }],
  keywords: [
    "React components",
    "Next.js",
    "Tailwind CSS",
    "accessible UI",
    "copy-in components",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AP UI",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@exdeveloper__",
  },
  verification: {
    google: "1cFaK2RI5pPIpetkkRA7e0S5qFz66x4fdb4ZhvMT5eE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${display.variable} ${mono.variable}`}
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
