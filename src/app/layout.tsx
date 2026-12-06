import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({
  src: "../assets/plus-jakarta-sans.ttf",
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bodhq.cz"),
  title: "Nová generace školních systémů",
  description:
    "Otevřený školní systém pro vlastní server. Rozvrh, prostory a třídnice jako samostatně instalované agendy.",
  alternates: { canonical: "/" },
  icons: {
    icon: { url: "/brand/favicon.svg", type: "image/svg+xml", sizes: "any" },
  },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: "bod",
    title: "Nová generace školních systémů",
    description: "Navrženo pro lepší školu. Od studentů, pro studenty.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="cs" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('bod-theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))}catch{document.documentElement.classList.toggle('dark',matchMedia('(prefers-color-scheme: dark)').matches)}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
