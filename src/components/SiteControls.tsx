"use client";

import { useState } from "react";
import { Button } from "./Button";
import { agendas, installCommands } from "@/content/site";

export function ThemeToggle() {
  return (
    <Button
      size="icon"
      aria-label="Přepnout světlý a tmavý vzhled"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("bod-theme", dark ? "dark" : "light");
        } catch {}
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
        <circle
          cx="12"
          cy="12"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
      </svg>
    </Button>
  );
}

export function AgendaExplorer() {
  const [selected, setSelected] = useState(2);
  const agenda = agendas[selected];
  return (
    <div className="agenda-explorer">
      <fieldset className="agenda-options">
        <legend className="sr-only">Vyberte agendu</legend>
        {agendas.map((item, index) => (
          <label key={item.id} className="agenda-option">
            <input
              type="radio"
              name="agenda"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            <span>
              <span className="agenda-number">0{index + 1}</span>
              {item.name}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="agenda-detail" aria-live="polite" aria-atomic="true">
        <div>
          <p className="eyebrow">{agenda.name}</p>
          <h3>{agenda.title}</h3>
          <p>{agenda.description}</p>
        </div>
        <div className="record-flow" aria-label="Co agenda zahrnuje">
          {agenda.records.map((record) => (
            <span key={record}>{record}</span>
          ))}
        </div>
        <p className="dependency">
          <strong>Vyžaduje:</strong>{" "}
          {agenda.dependencies.length
            ? agenda.dependencies.join(", ")
            : "pouze jádro"}
        </p>
      </div>
    </div>
  );
}

export function InstallCommands() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(installCommands);
      setStatus("Příkazy zkopírovány.");
    } catch {
      setStatus("Kopírování se nezdařilo. Označte a zkopírujte příkazy ručně.");
    }
  }
  return (
    <div className="terminal">
      <div className="terminal-header">
        <span>Linux + Docker Compose</span>
        <Button size="sm" onClick={copy}>
          Kopírovat příkazy
        </Button>
      </div>
      <pre tabIndex={0} aria-label="Instalace rozvrhu včetně závislostí">
        <code>{installCommands}</code>
      </pre>
      <p role="status" className="copy-status">
        {status || "Instaluje rozvrh, školu a prostory."}
      </p>
    </div>
  );
}
