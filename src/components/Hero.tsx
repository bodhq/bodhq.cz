"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useRef } from "react";
import { ButtonLink } from "./Button";
import { links } from "@/content/site";

const layers = [
  { name: "Jádro", id: "core", detail: "Účty a přístupy", number: "00" },
  {
    name: "Škola",
    id: "school",
    detail: "Třídy, skupiny a školní rok",
    number: "01",
  },
  {
    name: "Prostory",
    id: "rooms",
    detail: "Budovy, podlaží a učebny",
    number: "02",
  },
  {
    name: "Rozvrh",
    id: "timetable",
    detail: "Hodiny, vyučující a učebny",
    number: "03",
  },
];

export function Hero() {
  const diagram = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      !diagram.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    diagram.current.style.setProperty(
      "--pointer-x",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 5}deg`,
    );
    diagram.current.style.setProperty(
      "--pointer-y",
      `${((event.clientY - bounds.top) / bounds.height - 0.5) * -5}deg`,
    );
  }
  function reset() {
    diagram.current?.style.setProperty("--pointer-x", "0deg");
    diagram.current?.style.setProperty("--pointer-y", "0deg");
  }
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
          <ButtonLink variant="default" size="lg" href="#instalace">
            Nainstalovat bod <span aria-hidden="true">↓</span>
          </ButtonLink>
          <ButtonLink size="lg" href={links.docs}>
            Otevřít dokumentaci <span aria-hidden="true">↗</span>
          </ButtonLink>
        </div>
        <p className="hero-note">#myslimenabudoucnost</p>
      </div>
      <div className="hero-diagram" onPointerMove={move} onPointerLeave={reset}>
        <figure aria-labelledby="assembly-caption">
          <div className="module-assembly" ref={diagram}>
            <ol
              className="module-layers"
              aria-label="Sestava pro rozvrh, od jádra po agendy"
            >
              {layers.map((layer, index) => (
                <li
                  className="module-layer"
                  key={layer.id}
                  style={{ "--layer": index } as CSSProperties}
                >
                  <div className="layer-heading">
                    <span className="layer-number">{layer.number}</span>
                    <strong>{layer.name}</strong>
                    <code>{layer.id}</code>
                  </div>
                  <p>{layer.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <figcaption id="assembly-caption">
            <span>
              <strong>Jádro a vybrané agendy.</strong>
              <br />
              Rozvrh využívá školu a prostory.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
