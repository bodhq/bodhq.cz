import { PageSchema } from "@/components/PageSchema";
import Link from "next/link";
import { pageMetadata } from "@/content/metadata";
import { agendaContent, links } from "@/content/site";
import catalog from "@/content/catalog.json";

export const metadata = pageMetadata("/moduly");

type ModuleId = keyof typeof catalog.modules;
const modules = (Object.keys(catalog.modules) as ModuleId[])
  .sort((a, b) => catalog.modules[a].title.localeCompare(catalog.modules[b].title, "cs"));

export default function Modules() {
  return (
    <main id="content" className="shell info-page">
      <PageSchema path="/moduly" />
      <header className="section-intro">
        <div className="section-heading">
          <p className="eyebrow">Maturitní projekt ve vývoji</p>
          <h1>Moduly<span className="period">.</span></h1>
        </div>
        <div className="section-summary">
          <p>
            Školní agendy jsou součástí bodu. Komunitní moduly mají
            v budoucnu propojit bod s dalšími systémy. Zatím je nelze instalovat.
          </p>
          <a className="text-link" href="#komunita">Plánované integrace <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      <section>
        <h2>Školní agendy</h2>
        <div>
          <p>
            Všechny agendy používají společné jádro. U každé najdete její přímé
            závislosti a odkaz na zdrojový kód. Přehled zachycuje vývojovou
            verzi. Před instalací si ověřte <a href={`${links.docs}/getting-started/modules/`}>obsah konkrétního vydání</a>.
          </p>
          <dl>
            {modules.map((id) => {
              const item = catalog.modules[id];
              return (
                <div id={id} key={id}>
                  <dt>
                    <a href={`${links.github}/tree/main/modules/${id}`} aria-label={`${item.title}, zdrojový kód na GitHubu`}>
                      {item.title} <span aria-hidden="true">↗</span>
                    </a>
                  </dt>
                  <dd>{agendaContent[id].description}</dd>
                  {item.requires.length > 0 && (
                    <dd className="module-requirements">
                      <span>Přímé závislosti</span>
                      {item.requires.map((key, index) => (
                        <span key={key}>
                          {index > 0 && ", "}
                          <a href={`#${key}`}>{catalog.modules[key as ModuleId].title}</a>
                        </span>
                      ))}
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
          <Link className="text-link" href="/vyvoj">Vyzkoušet lokálně <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section id="komunita">
        <h2>Komunitní moduly</h2>
        <div>
          <p>
            Jde o plánované integrace. Přenos dat zatím není ověřený.
            Názvy označují zamýšlený zdroj nebo cíl dat. Nevyjadřují partnerství
            ani schválení ze strany uvedených organizací.
          </p>
          <dl>
            {catalog.planned.map(({ id, name, category, scope, limit }) => (
              <div id={id} key={id}>
                <dt>{name} <small>{category}</small></dt>
                <dd>{scope}</dd>
                <dd>
                  <details>
                    <summary>Co zbývá ověřit<span className="sr-only"> pro {name}</span></summary>
                    <p>{limit}</p>
                  </details>
                </dd>
              </div>
            ))}
          </dl>
          <p>
            Maturitní projekt vyvíjejí jen Eliáš Jan Procházka a Filip Nagy.
            Během zpracování práce externí příspěvky nepřijímáme.
            Vydané komunitní moduly a jejich požadavky najdete v{" "}
            <a href={links.registry}>registru modulů</a>. Na{" "}
            <a href={links.discord}>Discordu</a> nám můžete popsat, co vám chybí.
            Neposílejte exporty ani osobní údaje.
          </p>
        </div>
      </section>
    </main>
  );
}
