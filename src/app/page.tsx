import { ButtonLink } from "@/components/Button";
import { MotionDeck } from "@/components/MotionDeck";
import { AgendaSelection } from "@/components/ModuleAssembly";
import { BrandName } from "@/components/BrandName";
import { Hero } from "@/components/Hero";
import { SiteHeader } from "@/components/SiteHeader";
import { InstallCommands } from "@/components/InstallCommands";
import { TimetablePreview } from "@/components/TimetablePreview";
import { links } from "@/content/site";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <AgendaSelection>
        <main id="content">
          <Hero />
          <section className="showcase" id="rozvrh" aria-labelledby="preview-title">
            <div className="shell">
              <header className="section-intro">
                <div className="section-heading">
                  <p className="eyebrow">Ukázková škola</p>
                  <h2 id="preview-title">Pondělí bez oken?</h2>
                </div>
                <div className="section-summary">
                  <p>
                    Obě skupiny mají pátou hodinu volno. Můžou skončit dřív, i když je odborná
                    učebna obsazená?
                  </p>
                  <a className="text-link" href={`${links.docs}/guides/planning/`}>
                    Od úvazků po zveřejnění rozvrhu <Arrow />
                  </a>
                </div>
              </header>
              <TimetablePreview />
            </div>
          </section>
          <section className="principles shell" aria-labelledby="principles-title">
            <div className="section-heading">
              <p className="eyebrow">Pod vaší správou</p>
              <h2 id="principles-title">
                Vlastní server.
                <br />
                Otevřený kód.
              </h2>
            </div>
            <MotionDeck className="link-deck">
              <div className="link-keys" data-face>
                <ButtonLink
                  variant="keycap"
                  className="deck-link"
                  href={`${links.docs}/operations/deployment/#záloha-a-obnova`}
                >
                  <strong>
                    Data na vašem serveru <Arrow />
                  </strong>
                  <span>
                    Aplikace, databáze i soubory běží ve vaší instalaci. Správu služeb, záloh a
                    obnovy zajišťuje <BrandName /> CLI.
                  </span>
                </ButtonLink>
                <ButtonLink
                  variant="keycap"
                  className="deck-link"
                  href={`${links.docs}/getting-started/modules/`}
                >
                  <strong>
                    Agendy podle potřeb školy <Arrow />
                  </strong>
                  <span>
                    Rozvrh využívá třídy a učebny. Třídnice navazuje na rozvrh.
                    Každá agenda popisuje, co ke své práci potřebuje.
                  </span>
                </ButtonLink>
                <ButtonLink variant="keycap" className="deck-link" href={links.github}>
                  <strong>
                    Kód otevřený k úpravám <Arrow />
                  </strong>
                  <span>
                    Zdrojové kódy jsou veřejné. Dokumentace vysvětluje architekturu, HTTP API i
                    vytvoření vlastní agendy.
                  </span>
                </ButtonLink>
              </div>
            </MotionDeck>
          </section>
          <section id="instalace" className="showcase" aria-labelledby="install-title">
            <div className="shell">
              <header className="section-intro">
                <div className="section-heading">
                  <p className="eyebrow">Vývojová verze</p>
                  <h2 id="install-title" className="brand-phrase">
                    Spustit <BrandName /> lokálně
                  </h2>
                </div>
                <div className="section-summary">
                  <p>
                    Veřejný instalátor teď není dostupný. Ze zdrojů si můžete spustit
                    všechny agendy najednou. Vyberte si jednu a podívejte se, na které další navazuje.
                  </p>
                  <a className="text-link" href={`${links.docs}/development/setup/`}>
                    Požadavky a postup spuštění <Arrow />
                  </a>
                </div>
              </header>
              <InstallCommands />
              <div className="release-scope">
                <div>
                  <h3>Než začnete</h3>
                  <p>
                    Připravte si Git, Docker s Compose, Node.js, pnpm, Python a uv.
                    Do zkušební školy zadávejte jen smyšlené údaje.
                  </p>
                </div>
                <div>
                  <h3>Co vyzkoušet</h3>
                  <p>
                    Založte třídu, rozdělte ji na skupiny a zkuste do rozvrhu umístit dvě
                    hodiny ve stejné učebně. Jak byste kolizi vyřešili?
                  </p>
                </div>
                <div>
                  <h3>Kde jste se zasekli?</h3>
                  <p>
                    Na <a className="text-link" href={links.discord}>Discordu</a> nám napište,
                    co jste chtěli udělat a co se stalo. Vynechte jména, hesla a soukromé zprávy.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="developer-section shell" aria-labelledby="developer-title">
            <h2 id="developer-title" className="section-heading">Dokumentace pro vývojáře.</h2>
            <MotionDeck className="link-deck">
              <div className="link-keys" data-face>
                <ButtonLink
                  variant="keycap"
                  className="deck-link"
                  href={`${links.docs}/development/architecture/`}
                >
                  <strong>
                    Architektura <Arrow />
                  </strong>
                  <span>Jak se agendy propojují s jádrem.</span>
                </ButtonLink>
                <ButtonLink
                  variant="keycap"
                  className="deck-link"
                  href={`${links.docs}/development/modules/`}
                >
                  <strong>
                    Vlastní agenda <Arrow />
                  </strong>
                  <span>Od založení modulu po první stránku.</span>
                </ButtonLink>
                <ButtonLink variant="keycap" className="deck-link" href={links.github}>
                  <strong>
                    Zdrojový kód <Arrow />
                  </strong>
                  <span>Repozitář, změny a příspěvky.</span>
                </ButtonLink>
              </div>
            </MotionDeck>
          </section>
        </main>
      </AgendaSelection>
      <footer className="site-footer shell">
        <p className="footer-brand">
          <a href="#" className="footer-wordmark" aria-label="bod, zpět nahoru">
            <BrandName />
          </a>
          <span>Navrženo pro lepší školu. #myslimenabudoucnost</span>
        </p>
        <nav aria-label="Odkazy v zápatí">
          <div>
            <a href={links.docs}>Nápověda</a>
            <a href={links.github}>GitHub</a>
          </div>
          <div>
            <a href={links.discord}>Discord</a>
            <a href={links.instagram} rel="me">Instagram</a>
            <a href={links.tiktok} rel="me">TikTok</a>
          </div>
        </nav>
      </footer>
    </>
  );
}
