"use client";

import { createContext, useContext, useId, useState, type ReactNode } from "react";
import { agendas, links, requirements, type AgendaId } from "@/content/site";
import { AgendaSymbol } from "./AgendaSymbol";
import { Button } from "./Button";
import { MotionDeck } from "./MotionDeck";
import styles from "./ModuleAssembly.module.css";

const AgendaContext = createContext<readonly [AgendaId, (value: AgendaId) => void] | null>(
  null,
);

export function AgendaSelection({ children }: { children: ReactNode }) {
  const selection = useState<AgendaId>("timetable");
  return <AgendaContext value={selection}>{children}</AgendaContext>;
}

export function useAgenda() {
  const selection = useContext(AgendaContext);
  if (!selection) throw new Error("Missing AgendaSelection");
  return selection;
}

export function AgendaKeypad({ descriptionId }: { descriptionId?: string }) {
  const [value, onChange] = useAgenda();
  const active = agendas.findIndex((item) => item.id === value);
  function stepBy(step: number) {
    onChange(agendas[(active + step + agendas.length) % agendas.length].id);
  }

  return (
    <div className={styles.assembly}>
      <MotionDeck className={styles.stage} onSwipe={stepBy}>
        {descriptionId && (
          <span className={styles.hint} aria-hidden="true">
            Vyberte agendu
            <svg
              width="56"
              viewBox="0 0 64 48"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
            >
              <path d="M3 40Q39 42 54 7L39 13M54 7l1 14" />
            </svg>
          </span>
        )}
        <div
          className={styles.keypad}
          role="radiogroup"
          aria-label={descriptionId ? "Prozkoumat školní agendy" : "Prozkoumat závislosti agend"}
          data-face
        >
          {agendas.map((item, index) => (
            <Button
              variant="keycap"
              className={styles.key}
              key={item.id}
              role="radio"
              aria-checked={active === index}
              aria-label={item.name}
              aria-describedby={descriptionId ? `${descriptionId}-${item.id}` : undefined}
              tabIndex={active === index ? 0 : -1}
              onClick={() => onChange(item.id)}
            >
              <AgendaSymbol name={item.id} />
              {item.name}
              {!descriptionId && requirements[value].includes(item.id) && (
                <svg className={styles.included} viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M3 8l3 3 7-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </Button>
          ))}
        </div>
      </MotionDeck>
    </div>
  );
}

export function ModuleAssembly() {
  const id = useId();
  const [agenda] = useAgenda();
  return (
    <figure id="agendy" className={styles.figure}>
      <AgendaKeypad descriptionId={id} />
      <figcaption className={styles.caption}>
        {agendas.map((item) => (
          <div key={item.id} aria-hidden={item.id !== agenda}>
            <a
              href={`${links.docs}/${item.guide}/`}
              aria-label={`Nápověda pro agendu ${item.name}`}
            >
              {item.name} <span aria-hidden="true">↗</span>
            </a>
            <p id={`${id}-${item.id}`}>{item.description}</p>
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
