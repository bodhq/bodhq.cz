import { links } from "@/content/site";
import { ButtonLink } from "./Button";
import { ModuleAssembly } from "./ModuleAssembly";

export function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Od studentů, pro studenty.</p>
        <h1 id="hero-title">
          Nová generace
          <br />
          školních systémů<span className="period">.</span>
        </h1>
        <p className="hero-intro">
          Rozvrh, suplování a třídnice v jednom otevřeném systému na serveru vaší školy.
        </p>
        <div className="actions">
          <ButtonLink variant="primary" size="lg" href={links.discord}>
            Přidat se na Discord <span aria-hidden="true">↗</span>
          </ButtonLink>
          <ButtonLink size="lg" href="#rozvrh">
            Zkusit rozvrh <span aria-hidden="true">↓</span>
          </ButtonLink>
        </div>
      </div>
      <ModuleAssembly />
    </section>
  );
}
