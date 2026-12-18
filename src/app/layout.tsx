import Link from "next/link";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ButtonInteractions } from "@/components/SiteControls";
import { SiteHeader } from "@/components/SiteHeader";
import { BrandName } from "@/components/BrandName";
import { links } from "@/content/site";
import "./globals.css";

const jakarta = localFont({
  src: "../assets/plus-jakarta-sans.ttf",
  variable: "--font-jakarta",
  display: "swap",
});

const iconVersion = createHash("sha256")
  .update(readFileSync(join(process.cwd(), "public/brand/favicon.svg")))
  .digest("hex")
  .slice(0, 12);

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bodhq.cz"),
  title: "Nová generace školních systémů",
  description:
    "K maturitě jsme vytvořili apku pro celou školu. Rozvrh, úkoly, zprávy i známky. Co by sis vybral ty?",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: `/brand/favicon.svg?v=${iconVersion}`, type: "image/svg+xml", sizes: "any" },
      { url: `/brand/favicon.png?v=${iconVersion}`, type: "image/png", sizes: "32x32" },
    ],
    shortcut: `/favicon.ico?v=${iconVersion}`,
    apple: { url: `/brand/apple-touch-icon.png?v=${iconVersion}`, sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: "bod",
    title: "Nová generace školních systémů",
    description: "Navrženo pro lepší školu. Od studentů, pro studenty.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className={jakarta.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('bod-theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))}catch{document.documentElement.classList.toggle('dark',matchMedia('(prefers-color-scheme: dark)').matches)}`,
          }}
        />
      </head>
      <body>
        <ButtonInteractions />
        <SiteHeader />
        {children}
        <footer className="site-footer shell">
          <p className="footer-brand">
            <Link href="/" className="footer-wordmark" aria-label="bod, úvodní stránka">
              <BrandName />
            </Link>
            <span>Navrženo pro lepší školu. #myslimenabudoucnost</span>
          </p>
          <nav aria-label="Odkazy v zápatí">
            <div>
              <a href={links.docs}>Nápověda</a>
              <Link href="/vyvoj">Pro vývojáře</Link>
              <a href={links.github}>GitHub</a>
            </div>
            <div>
              <a href={links.discord}>Discord</a>
              <a href={links.instagram} rel="me">Instagram</a>
              <a href={links.tiktok} rel="me">TikTok</a>
            </div>
          </nav>
        </footer>
      </body>
    </html>
  );
}
