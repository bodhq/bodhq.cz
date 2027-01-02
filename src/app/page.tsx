import { ButtonLink } from "@/components/Button";
import { Hero } from "@/components/hero/Hero";
import { MotionDeck } from "@/components/MotionDeck";
import { ModuleAssembly } from "@/components/catalog/ModuleAssembly";
import { links } from "@/content/site";
import { pageMetadata, website } from "@/content/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <main id="content" className={styles.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <section id="projekt" className={styles.project} aria-labelledby="project-title">
        <header data-scroll-scene="" className={`shell ${styles.center}`}>
          <p className="eyebrow">Neděle, 20:05</p>
          <h2 id="project-title">
            <span>Do školy musíš.</span>{" "}
            <span>Do minulosti ne.</span>
          </h2>
          <p>
            Co se zítra změnilo v&nbsp;rozvrhu a&nbsp;kde máš další hodinu?
            Jsme Eliáš a&nbsp;Filip ze SPŠE Plzeň a&nbsp;jako maturitní projekt
            vyvíjíme otevřený školní systém pro školy, které chtějí mít svá data
            pod vlastní kontrolou.
          </p>
        </header>
        <div data-scroll-scene="" className={styles.clockScene} aria-hidden="true">
          <div className={styles.clock}>
            <span />
          </div>
        </div>
        <div className={`shell ${styles.stories}`}>
          <article className="section-heading">
            <p className="eyebrow">Žák</p>
            <h3>Kam jdu na<br /><span>další hodinu?</span></h3>
            <p>
              Změna učebny, suplování i&nbsp;přestávka na první pohled.
              Rozvrh si připojíš do vlastního kalendáře a&nbsp;změny se do něj načtou samy.
            </p>
            <a className="text-link" href={`${links.docs}/guides/timetable/#jak-dostanu-rozvrh-do-kalendáře`}>
              Připojit kalendář <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="section-heading" id="rozvrh">
            <p className="eyebrow">Učitel</p>
            <h3>Je změna už<br /><span>zveřejněná?</span></h3>
            <p>
              Přehled dne ukazuje aktuální hodinu, zástupy i&nbsp;stav zveřejnění.
              Na stejném místě zapíšeš docházku a&nbsp;třídní vyřídí omluvenky.
            </p>
            <a className="text-link" href={`${links.docs}/guides/journal/`}>
              Jak funguje třídnice <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="section-heading">
            <p className="eyebrow">Rozvrhář</p>
            <h3>Co rozbije<br /><span>tenhle přesun?</span></h3>
            <p>
              Před potvrzením vidíš dopad i&nbsp;kolize učeben a&nbsp;učitelů.
              S&nbsp;návrhem stálého rozvrhu pomáhá optimalizační generátor,
              který můžeš ručně doladit.
            </p>
            <a className="text-link" href={`${links.docs}/guides/planning/`}>
              Jak se sestavuje rozvrh <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>
      <section className="agendas shell" id="agendy" aria-labelledby="agendas-title">
        <div className="section-heading">
          <p className="eyebrow">Pro školy</p>
          <h2 id="agendas-title">Stačí vám<br />jen rozvrh?</h2>
          <p className="agendas-intro">
            K&nbsp;rozvrhu a&nbsp;suplování potřebujete jen evidenci školy a&nbsp;prostory.
            Další vestavěné agendy jsou připravené ve zdrojovém kódu a&nbsp;zapínají se
            podle verze a&nbsp;potřeb školy.
          </p>
          <div className={styles.links} id="instalace">
            <ButtonLink href="/moduly" prefetch={false}>
              Prohlédnout moduly <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink href="/vyvoj" prefetch={false}>
              Spustit lokálně <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </div>
        <ModuleAssembly />
      </section>
      <section
        id="provoz"
        data-scroll-scene=""
        className={styles.operations}
        aria-labelledby="operations-title"
      >
        <div className={styles.operationsGlass} aria-hidden="true" />
        <div className={`shell ${styles.operationsInner}`}>
          <header className="section-intro">
            <div className="section-heading">
              <p className="eyebrow">Vlastní školní provoz</p>
              <h2 id="operations-title">
                Klidné rozhraní.
                <br />
                <span className={styles.accent}>Pevný základ.</span>
              </h2>
            </div>
            <div className="section-summary">
              <p>
                První věta nese změnu, stará hodnota zůstává čitelná jako kontext.
                Za čistým rozhraním stojí architektura připravená na samostatný provoz školy
                bez závislosti na cizím cloudu.
              </p>
            </div>
          </header>
          <div className={`release-scope ${styles.pillars}`}>
            <div>
              <h3>Data zůstávají ve škole</h3>
              <p>
                Každá škola běží na vlastní izolované instanci nad PostgreSQL, Redis,
                antivirovou kontrolou příloh a&nbsp;šifrovanou zálohou s&nbsp;obnovou.
              </p>
            </div>
            <div>
              <h3>Koncept se neplete s&nbsp;rozvrhem</h3>
              <p>
                Rozpracované suplování zůstává skryté až do zveřejnění. Systém hlídá
                kolize i&nbsp;souběžné úpravy a&nbsp;odděluje práva správce od záznamů žáků.
              </p>
            </div>
            <div>
              <h3>Jasný rozsah první verze</h3>
              <p>
                Otevřený kód pod licencí MIT bez uzamčení dodavatelem. Cílem první stabilní
                verze 1.0 je spolehlivý rozvrh a&nbsp;suplování jedné školy.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className={`shell section-heading ${styles.center} ${styles.community}`}
        aria-labelledby="community-title"
      >
        <p className="eyebrow">Od studentů, pro studenty.</p>
        <h2 id="community-title">
          Co bys změnil<br /><span>jako první?</span>
        </h2>
        <p>
          Na Discordu sdílíme postup vývoje a&nbsp;sbíráme podněty od studentů,
          učitelů i&nbsp;rozvrhářů. Neposílej skutečná jména, fotky ani údaje ze školy.
        </p>
        <ButtonLink variant="primary" size="lg" href={links.discord}>
          Přidat se na Discord <span aria-hidden="true">↗</span>
        </ButtonLink>
      </section>
      <section
        id="pilot"
        className={`developer-section shell ${styles.pilot}`}
        aria-labelledby="pilot-title"
      >
        <header className={`section-heading ${styles.center}`}>
          <p className="eyebrow">Připravujeme první pilot</p>
          <h2 id="pilot-title">
            Vyzkoušejte bod bez rizika<br /><span>vedle stávajícího systému.</span>
          </h2>
          <p>
            Hledáme první školy pro úvodní rozhovor a&nbsp;šestitýdenní paralelní pilot
            rozvrhu a&nbsp;suplování. Pro první zkoušku používáme smyšlenou školu
            bez reálných osobních údajů.
          </p>
        </header>
        <MotionDeck className="link-deck">
          <div className="link-keys" data-face>
            <ButtonLink variant="keycap" className="deck-link" href="/soukromi" prefetch={false}>
              <strong>
                Domluvit ukázku <span aria-hidden="true">→</span>
              </strong>
              <span>Kontakt na tým bodu a&nbsp;nezávazné představení nad smyšlenou školou.</span>
            </ButtonLink>
            <ButtonLink
              variant="keycap"
              className="deck-link"
              href={`${links.docs}/getting-started/introduction/`}
            >
              <strong>
                Návody k bodu <span aria-hidden="true">↗</span>
              </strong>
              <span>Průvodce první ukázkou, rolemi ve škole i&nbsp;samostatným provozem.</span>
            </ButtonLink>
            <ButtonLink
              variant="keycap"
              className="deck-link"
              href={`${links.github}/releases`}
            >
              <strong>
                Vydání na GitHubu <span aria-hidden="true">↗</span>
              </strong>
              <span>Zdrojový kód, poznámky ke změnám a&nbsp;přehled dostupných verzí.</span>
            </ButtonLink>
          </div>
        </MotionDeck>
      </section>
    </main>
  );
}
