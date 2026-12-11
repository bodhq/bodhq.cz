"use client";

import { BrandName } from "./BrandName";
import { ButtonLink } from "./Button";
import { ModuleAssembly } from "./ModuleAssembly";
import { links } from "@/content/site";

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
        <div className="hero-intro">
          <p>
            <strong>Navrženo pro lepší školu.</strong> Rozvrh, prostory a
            třídnice na jednom místě. Agendy pro vlastní školní server.
          </p>
        </div>
        <div className="actions">
          <ButtonLink variant="primary" size="lg" href="#instalace">
            <span>Nainstalovat <BrandName /></span> <span aria-hidden="true">↓</span>
          </ButtonLink>
          <ButtonLink size="lg" href={links.docs}>
            Otevřít dokumentaci <span aria-hidden="true">↗</span>
          </ButtonLink>
        </div>
        <p className="hero-note">#myslimenabudoucnost</p>
      </div>
      <ModuleAssembly />
    </section>
  );
}
