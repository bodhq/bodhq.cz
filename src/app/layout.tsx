import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ButtonInteractions } from "@/components/SiteControls";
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
    "Otevřený školní systém pro vlastní server. Automatické i ruční sestavení rozvrhu, kontrola kolizí, suplování a třídnice.",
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
    <html lang="cs" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('bod-theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))}catch{document.documentElement.classList.toggle('dark',matchMedia('(prefers-color-scheme: dark)').matches)}`,
          }}
        />
      </head>
      <body>
        <ButtonInteractions />
        {children}
      </body>
    </html>
  );
}
