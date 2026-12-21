import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { links } from "./site";

export const siteUrl = new URL("https://www.bodhq.cz/");

export function versionedAsset(path: string) {
  const file = readFileSync(join(process.cwd(), "public", path));
  const hash = createHash("sha256").update(file).digest("hex").slice(0, 12);
  return `${path}?v=${hash}`;
}

export const pages = {
  "/": {
    title: "Školní informační systém s otevřeným kódem",
    shareTitle: "Nová generace školních systémů",
    description:
      "Eliáš a Filip ze SPŠE Plzeň vyvíjejí bod jako maturitní projekt. Prohlédněte si školní agendy nebo vyzkoušejte otevřený kód na vlastním počítači.",
    image: versionedAsset("/share/bod.jpg"),
    alt: "Bílé logo bod mezi dvěma skleněnými oblouky na tmavém pozadí.",
  },
  "/moduly": {
    title: "Školní agendy a komunitní moduly | bod",
    shareTitle: "Které moduly bodu si můžete vyzkoušet?",
    description: "Přehled školních agend ve zdrojovém kódu, jejich závislostí a plánovaných integrací.",
    image: versionedAsset("/share/bod.jpg"),
    alt: "Bílé logo bod na tmavém pozadí.",
  },
  "/soukromi": {
    title: "Soukromí a kontakt | bod",
    shareTitle: "Kdo provozuje bodhq.cz",
    description: "Autoři maturitního projektu bod, kontakt na provozovatele webu, informace o osobních údajích a licencích.",
    image: versionedAsset("/share/bod.jpg"),
    alt: "Bílé logo bod na tmavém pozadí.",
  },
  "/vyvoj": {
    title: "Lokální instalace a vývoj školního informačního systému",
    shareTitle: "Jak spustit bod na vlastním počítači",
    description:
      "Spusťte si bod ze zdrojového kódu. Najdete tu potřebné nástroje, příkazy ke zkopírování, závislosti modulů a dokumentaci pro vývojáře.",
    image: versionedAsset("/share/vyvoj.jpg"),
    alt: "Tři klávesy se symbolem kódu a nápis Spustit lokálně.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, shareTitle, description, image, alt } = pages[path];
  const url = new URL(path, siteUrl);
  const preview = new URL(image, siteUrl);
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
      title: shareTitle,
      description,
      images: [{ url: preview, width: 1200, height: 630, type: "image/jpeg", alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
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
    operatingSystem: "Web",
    inLanguage: ["cs", "en"],
    license: new URL("blob/main/LICENSE", links.github + "/").href,
    image: new URL(pages["/"].image, siteUrl).href,
    softwareHelp: { "@type": "CreativeWork", url: links.docs },
    sameAs: links.github,
  },
};
