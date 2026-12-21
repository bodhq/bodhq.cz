import Link from "next/link";
import { pageMetadata } from "@/content/metadata";
import { agendaContent, links } from "@/content/site";
import { CommunityModules } from "@/components/CommunityModules";
import catalog from "@/content/catalog.json";

export const metadata = pageMetadata("/moduly");

type ModuleId = keyof typeof catalog.modules;
const modules = (Object.keys(catalog.modules) as ModuleId[])
  .sort((a, b) => catalog.modules[a].title.localeCompare(catalog.modules[b].title, "cs"));

export default function Modules() {
  return (
    <main id="content" className="shell info-page">
      <header className="section-intro">
        <div className="section-heading">
          <p className="eyebrow">Maturitní projekt ve vývoji</p>
          <h1>Moduly<span className="period">.</span></h1>
        </div>
        <div className="section-summary">
          <p>
            Školní agendy jsou součástí bodu. Komunitní moduly mohou
            přidat další agendy i propojení s jinými systémy. Zatím je nelze instalovat.
          </p>
          <a className="text-link" href="#komunita">Komunitní moduly <span aria-hidden="true">↓</span></a>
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
          <CommunityModules />
          <p>
            Maturitní projekt vyvíjejí jen Eliáš Jan Procházka a Filip Nagy.
            Během zpracování práce externí příspěvky nepřijímáme.
            Na <a href={links.discord}>Discordu</a> nám můžete popsat, co vám chybí.
            Neposílejte exporty ani osobní údaje.
          </p>
        </div>
      </section>
    </main>
  );
}
