import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { SiteHeader } from "@/components/SiteHeader";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "Stránka nebyla nalezena",
  description:
    "Požadovaná stránka není dostupná. Vraťte se na úvodní stránku nebo otevřete dokumentaci.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="not-found shell">
        <p className="eyebrow">Chyba 404</p>
        <h1>Stránka nebyla nalezena.</h1>
        <p className="not-found-description">
          Zkontrolujte adresu nebo se vraťte na úvodní stránku.
        </p>
        <div className="actions">
          <ButtonLink variant="default" size="lg" href="/">
            Na úvodní stránku <span aria-hidden="true">→</span>
          </ButtonLink>
          <ButtonLink size="lg" href={links.docs}>
            Otevřít dokumentaci <span aria-hidden="true">↗</span>
          </ButtonLink>
        </div>
      </main>
    </>
  );
}
