import Link from "next/link";
import { ButtonLink } from "./Button";
import { ThemeToggle } from "./SiteControls";
import { links } from "@/content/site";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function SiteHeader() {
  return (
    <>
      <ButtonLink className="skip-link" href="#content">
        Přejít na obsah
      </ButtonLink>
      <header className="site-header shell">
        <Link href="/" className="wordmark" aria-label="bod, úvodní stránka">
          <span className="logo" aria-hidden="true" />
        </Link>
        <nav aria-label="Hlavní navigace">
          <Link href="/#agendy">Agendy</Link>
          <Link className="install-link" href="/#instalace">Spuštění</Link>
          <a href={links.docs}>
            Nápověda <Arrow />
          </a>
          <a className="community-link" href={links.discord}>
            Discord <Arrow />
          </a>
          <ThemeToggle />
        </nav>
      </header>
    </>
  );
}
