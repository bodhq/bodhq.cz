import Link from "next/link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ButtonInteractions } from "@/components/SiteControls";
import { SiteHeader } from "@/components/SiteHeader";
import { BrandName } from "@/components/BrandName";
import { links } from "@/content/site";
import { siteUrl, versionedAsset } from "@/content/metadata";
import "./globals.css";

const jakarta = localFont({
  src: "../assets/plus-jakarta-sans.ttf",
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "bod",
  icons: {
    icon: [
      { url: versionedAsset("/brand/favicon.svg"), type: "image/svg+xml", sizes: "any" },
      { url: versionedAsset("/brand/favicon.png"), type: "image/png", sizes: "32x32" },
    ],
    shortcut: versionedAsset("/favicon.ico"),
    apple: { url: versionedAsset("/brand/apple-touch-icon.png"), sizes: "180x180" },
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
            <Link prefetch={false} href="/" className="footer-wordmark" aria-label="bod, úvodní stránka">
              <BrandName />
            </Link>
            <span>Maturitní projekt ve vývoji.</span>
          </p>
          <nav aria-label="Odkazy v zápatí">
            <div>
              <Link prefetch={false} href="/moduly">Moduly</Link>
              <Link prefetch={false} href="/soukromi">Soukromí a kontakt</Link>
              <a href={links.docs}>Nápověda</a>
              <Link prefetch={false} href="/vyvoj">Pro vývojáře</Link>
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
