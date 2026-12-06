import { Hero } from "@/components/Hero";
import { SiteHeader } from "@/components/SiteHeader";
import { AgendaExplorer, InstallCommands } from "@/components/SiteControls";
import { links } from "@/content/site";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <Hero />
        <section
          id="agendy"
          className="agenda-section shell"
          aria-labelledby="agendas-title"
        >
          <div className="section-heading">
            <p className="eyebrow">Agendy</p>
            <h2 id="agendas-title">
              Škola, prostory,
              <br />
              rozvrh a třídnice.
            </h2>
            <p>
              Účty a přístupy jsou součástí jádra. Školní agendy přidáváte
              zvlášť. Vyberte si, co má vaše instalace umět.
            </p>
          </div>
          <AgendaExplorer />
        </section>
        <section
          className="principles shell"
          aria-labelledby="principles-title"
        >
          <div className="section-heading">
            <p className="eyebrow">Pod vaší správou</p>
            <h2 id="principles-title">
              Vlastní server.
              <br />
              Otevřený kód.
            </h2>
          </div>
          <dl className="principle-list">
            <div>
              <dt>Data na vašem serveru</dt>
              <dd>
                Aplikace, databáze i soubory běží ve vaší instalaci. Správu
                služeb, záloh a obnovy zajišťuje bod CLI.
              </dd>
            </div>
            <div>
              <dt>Stahujete vybrané agendy</dt>
              <dd>
                Jádro a agendy se distribuují odděleně. Instalátor dopočítá
                závislosti a sdílené balíčky znovu nestahuje.
              </dd>
            </div>
            <div>
              <dt>Kód otevřený k úpravám</dt>
              <dd>
                Zdrojové kódy jsou veřejné. Dokumentace vysvětluje architekturu,
                HTTP API i vytvoření vlastní agendy.
              </dd>
            </div>
          </dl>
        </section>
        <section
          id="instalace"
          className="install-section shell"
          aria-labelledby="install-title"
        >
          <div className="section-heading">
            <p className="eyebrow">Pro správce</p>
            <h2 id="install-title">
              Instalace
              <br />
              bodu.
            </h2>
            <p>
              Linux server, Docker Engine s Compose a curl. Instalační průvodce
              se postará o výběr agend, doménu a HTTPS.
            </p>
            <a
              className="text-link"
              href={`${links.docs}/operations/deployment/`}
            >
              Celý postup a požadavky <Arrow />
            </a>
          </div>
          <div>
            <InstallCommands />
            <div className="operator-links">
              <a href={`${links.docs}/operations/deployment/#online-instalace`}>
                První instalace <Arrow />
              </a>
              <a href={`${links.docs}/operations/deployment/`}>
                Aktualizace a zálohy <Arrow />
              </a>
              <a href={links.releases}>
                Vydání a soubory <Arrow />
              </a>
            </div>
          </div>
        </section>
        <section
          className="developer-section shell"
          aria-labelledby="developer-title"
        >
          <p className="eyebrow">Pro vývojáře</p>
          <h2 id="developer-title">Dokumentace pro vývojáře.</h2>
          <div className="developer-links">
            <a href={`${links.docs}/development/architecture/`}>
              <strong>
                Architektura <Arrow />
              </strong>
              <span>Jádro, hostitelé a hranice agend.</span>
            </a>
            <a href={`${links.docs}/development/modules/`}>
              <strong>
                Vlastní agenda <Arrow />
              </strong>
              <span>Manifest, API a frontend modulu.</span>
            </a>
            <a href={links.github}>
              <strong>
                Zdrojový kód <Arrow />
              </strong>
              <span>Repozitář, změny a příspěvky.</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer shell">
        <a href="#" className="wordmark" aria-label="bod, zpět nahoru">
          <span className="logo" aria-hidden="true" />
        </a>
        <p>Navrženo pro lepší školu.</p>
        <nav aria-label="Odkazy v zápatí">
          <a href={links.docs}>Dokumentace</a>
          <a href={links.github}>GitHub</a>
        </nav>
      </footer>
    </>
  );
}
