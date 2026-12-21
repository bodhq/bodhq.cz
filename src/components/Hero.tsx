import { links } from "@/content/site";
import { ButtonLink } from "./Button";
import { GlassHero } from "./GlassHero";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy shell">
        <p className="eyebrow">Maturitní projekt ve vývoji</p>
        <h1 id="hero-title">
          Nová generace
          <br />
          školních systémů<span className="period">.</span>
        </h1>
        <div className="actions">
          <ButtonLink variant="primary" size="lg" href={links.discord}>
            Přidat se na Discord <span aria-hidden="true">↗</span>
          </ButtonLink>
          <ButtonLink size="lg" href="#projekt">
            O projektu <span aria-hidden="true">↓</span>
          </ButtonLink>
        </div>
      </div>
      <GlassHero />
    </section>
  );
}
