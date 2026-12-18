import type { Metadata } from "next";
import { links } from "./site";

export const siteUrl = new URL("https://www.bodhq.cz/");

export const pages = {
  "/": {
    title: "Nová generace školních systémů",
    description:
      "bod je školní informační systém s otevřeným kódem. Škola si vybere moduly od rozvrhu a třídnice po známky, úkoly a zprávy. Vše běží na jejím serveru.",
    image: "bod",
    alt: "Skleněné logo bod a slogan Nová generace školních systémů.",
  },
  "/rozvrh": {
    title: "Jak se zbavit okna v rozvrhu?",
    description:
      "Zkus přesunout hodiny v rozvrhu třídy 1.LA. Podaří se ti uvolnit učebnu a dostat celou třídu domů o 55 minut dřív?",
    image: "rozvrh",
    alt: "Ciferník a otázka O 55 minut dřív domů?",
  },
  "/vyvoj": {
    title: "Jak spustit školní systém lokálně",
    description:
      "Spusťte si bod ze zdrojového kódu. Najdete tu potřebné nástroje, příkazy ke zkopírování, závislosti modulů a dokumentaci pro vývojáře.",
    image: "vyvoj",
    alt: "Tři klávesy se symbolem kódu a nápis Spustit lokálně.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description, image, alt } = pages[path];
  const url = new URL(path, siteUrl);
  const preview = new URL(`/share/${image}.jpg`, siteUrl);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { "max-image-preview": "large" },
    openGraph: {
      type: "website",
      locale: "cs_CZ",
      siteName: "bod",
      url,
      title,
      description,
      images: [{ url: preview, width: 1200, height: 630, type: "image/jpeg", alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: preview, alt }],
    },
  };
}

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "bod",
  url: siteUrl.href,
  inLanguage: "cs",
  sameAs: [links.instagram, links.tiktok],
  about: {
    "@type": "WebApplication",
    name: "bod",
    url: siteUrl.href,
    description: pages["/"].description,
    applicationCategory: "EducationalApplication",
    image: new URL(`/share/${pages["/"].image}.jpg`, siteUrl).href,
    softwareHelp: { "@type": "CreativeWork", url: links.docs },
    sameAs: links.github,
  },
};
