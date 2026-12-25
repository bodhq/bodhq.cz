"use client";

import { useId, useState } from "react";
import { agendas, requirements, type AgendaId } from "@/content/site";
import { AgendaSymbol } from "./AgendaSymbol";
import { Button } from "../Button";
import { MotionDeck } from "../MotionDeck";
import styles from "./ModuleAssembly.module.css";

const examples = agendas.filter(({ id }) => id !== "core" && id !== "school" && id !== "rooms");

type KeypadProps = {
  value: AgendaId;
  onChange: (value: AgendaId) => void;
  descriptionId?: string;
};

export function AgendaKeypad({ value, onChange, descriptionId }: KeypadProps) {
  const keys = descriptionId ? examples : agendas;
  const active = keys.findIndex((item) => item.id === value);
  function stepBy(step: number) {
    onChange(keys[(active + step + keys.length) % keys.length].id);
  }

  return (
    <div className={styles.assembly}>
      <MotionDeck className={styles.stage} onSwipe={stepBy}>
        <div
          className={styles.keypad}
          data-examples={descriptionId ? "" : undefined}
          role="radiogroup"
          aria-label={descriptionId ? "Prozkoumat školní agendy" : "Prozkoumat závislosti agend"}
          data-face
        >
          {keys.map((item, index) => (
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
  const [agenda, setAgenda] = useState<AgendaId>("timetable");
  return (
    <figure className={styles.figure}>
      <AgendaKeypad value={agenda} onChange={setAgenda} descriptionId={id} />
      <figcaption className={styles.caption} aria-live="polite">
        {examples.map((item) => (
          <div key={item.id} aria-hidden={item.id !== agenda}>
            <strong>{item.name}</strong>
            <p id={`${id}-${item.id}`}>{item.description}</p>
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
