import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { MotionDeck } from "@/components/MotionDeck";
import { BrandName } from "@/components/BrandName";
import { InstallCommands } from "@/components/InstallCommands";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "Spuštění ze zdrojů",
  description: "Příkazy pro místní spuštění, závislosti školních agend a dokumentace pro vývojáře.",
  alternates: { canonical: "/vyvoj" },
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Development() {
  return (
    <main id="content">
      <section id="instalace" className="showcase" aria-labelledby="install-title">
        <div className="shell">
          <header className="section-intro">
            <div className="section-heading">
              <p className="eyebrow">Vývojová verze</p>
              <h1 id="install-title" className="brand-phrase">
                Spustit <BrandName /> lokálně
              </h1>
            </div>
            <div className="section-summary">
              <p>
                Ze zdrojů spustíte všechny agendy najednou. Na klávesnici si můžete
                prohlédnout, které agendy na sebe navazují. Výběr příkazy nemění.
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
  );
}
