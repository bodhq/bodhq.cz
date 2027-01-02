import { ButtonLink } from "@/components/Button";
import { Hero } from "@/components/hero/Hero";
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
      <section className={`shell ${styles.pilot}`} aria-labelledby="pilot-title">
        <div>
          <p className="eyebrow">Připravujeme první pilot</p>
          <h2 id="pilot-title">Jedna hodina očima celé školy</h2>
          <p>
            Přesuň učebnu, zkontroluj změnu jako žák a zapiš docházku jako učitel.
            Pro první zkoušku použij fiktivní školu a smyšlená data.
          </p>
        </div>
        <div className={styles.links}>
          <ButtonLink variant="primary" href={`${links.docs}/getting-started/introduction/#jak-si-projít-pilot`}>
            Projít pilot <span aria-hidden="true">↗</span>
          </ButtonLink>
          <ButtonLink href={`${links.github}/releases`}>Vydání na GitHubu</ButtonLink>
        </div>
      </section>
      <section id="projekt" className={styles.project} aria-labelledby="project-title">
        <header data-scroll-scene="" className={`shell ${styles.center}`}>
          <p className="eyebrow">Neděle, 20:05</p>
          <h2 id="project-title">
            <span>Do školy musíš.</span>{" "}
            <span>Do minulosti ne.</span>
          </h2>
          <p>
            Jdeš se podívat na zítřejší rozvrh a&nbsp;skončíš v&nbsp;roce 2005.
            Známe to. Jsme Eliáš a&nbsp;Filip ze SPŠE Plzeň a&nbsp;k&nbsp;maturitě
            vyvíjíme vlastní apku pro celou školu.
          </p>
        </header>
        <div data-scroll-scene="" className={styles.clockScene} aria-hidden="true">
          <div className={styles.clock}>
            <span />
          </div>
        </div>
        <div className={`shell ${styles.stories}`}>
          <div className="section-heading">
            <h3>Na kolik<br /><span>zítra?</span></h3>
            <p>
              Trénink, brigáda a&nbsp;teď i&nbsp;rozvrh. Přidej si ho do svého kalendáře.
              Změny ve výuce se do něj načtou automaticky.
            </p>
            <a className="text-link" href={`${links.docs}/guides/timetable/#jak-dostanu-rozvrh-do-kalendáře`}>
              Jak přidat rozvrh <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="section-heading" id="rozvrh">
            <h3>Míň oken<br /><span>v rozvrhu?</span></h3>
            <p>
              Při sestavování rozvrhu může škola dát přednost kratšímu čekání mezi hodinami
              nebo třeba dřívějšímu konci v&nbsp;pátek.
            </p>
            <a className="text-link" href={`${links.docs}/guides/planning/`}>
              Jak se sestavuje rozvrh <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="section-heading">
            <h3>Kde byl<br /><span>ten úkol?</span></h3>
            <p>
              V&nbsp;mailu? Ve třídním chatu? Zadání, svoji odevzdanou práci i&nbsp;komentář
              od učitele najdeš pohromadě přímo u&nbsp;úkolu.
            </p>
          </div>
        </div>
      </section>
      <section className="agendas shell" id="agendy" aria-labelledby="agendas-title">
        <div className="section-heading">
          <p className="eyebrow">Pro školy</p>
          <h2 id="agendas-title">Stačí vám<br />jen rozvrh?</h2>
          <p className="agendas-intro">
            K&nbsp;rozvrhu potřebujete evidenci školy a&nbsp;učebny. Další agendy si vyberete
            podle potřeby. Otevřený kód si můžete vyzkoušet na vlastním počítači.
            Dostupné funkce se liší podle verze.
          </p>
          <div className={styles.links} id="instalace">
            <ButtonLink href="/moduly" prefetch={false}>
              Prohlédnout moduly <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink href="/vyvoj" prefetch={false}>Spustit lokálně <span aria-hidden="true">→</span></ButtonLink>
          </div>
        </div>
        <ModuleAssembly />
      </section>
      <section className={`shell section-heading ${styles.center} ${styles.community}`} aria-labelledby="community-title">
        <p className="eyebrow">Od studentů, pro studenty.</p>
        <h2 id="community-title">A co bys<br /><span>vybral ty?</span></h2>
        <p>
          Co by v&nbsp;tvojí školní apce zůstalo a&nbsp;co by letělo jako první?
          Na Discord nám pošli svůj nápad bez jmen, fotek a&nbsp;údajů ze školy.
        </p>
        <ButtonLink variant="primary" size="lg" href={links.discord}>
          Napsat na Discord <span aria-hidden="true">↗</span>
        </ButtonLink>
      </section>
    </main>
  );
}
