"use client";

import { Fragment, useState } from "react";
import { agendas, setupCommands, links, requirements, type AgendaId } from "@/content/site";
import { Button } from "./Button";
import { MotionDeck } from "./MotionDeck";
import { AgendaKeypad, useAgenda } from "./ModuleAssembly";
import styles from "./InstallCommands.module.css";

function InstallTerminal({ agenda }: { agenda: AgendaId }) {
  const [copyResult, setCopyResult] = useState<string>();
  const names = [...requirements[agenda], agenda]
    .map((id) => agendas.find((item) => item.id === id)?.name)
    .join(", ");

  async function copy() {
    try {
      await navigator.clipboard.writeText(setupCommands.map((parts) => parts.join("")).join("\n"));
      setCopyResult("Příkazy zkopírovány.");
    } catch {
      setCopyResult("Kopírování se nezdařilo. Označte příkazy a zkopírujte je ručně.");
    }
  }

  return (
    <>
      <div className="terminal-header">
        <span>Vývojové prostředí</span>
        <Button variant="primary" size="lg" onClick={copy}>
          Kopírovat příkazy
        </Button>
      </div>
      <pre aria-label="Příkazy pro spuštění ze zdrojů">
        <code>
          {setupCommands.map(([command, args, suffix], index) => (
            <Fragment key={args}>
              {index > 0 && "\n"}
              <span data-token="command">{command}</span>
              {args}
              {suffix && <span data-token={suffix.startsWith("http") ? "url" : "option"}>{suffix}</span>}
            </Fragment>
          ))}
        </code>
      </pre>
      <div className="copy-status">
        <span>Agendy potřebné pro vybranou ukázku</span> <strong aria-live="polite">{names}</strong>
        <strong role="status">{copyResult}</strong>
      </div>
    </>
  );
}

export function InstallCommands() {
  const [agenda] = useAgenda();
  return (
    <div className={styles.setup}>
      <AgendaKeypad />
      <div>
        <MotionDeck className={styles.console} stable>
          <div className="terminal" data-face>
            <InstallTerminal key={agenda} agenda={agenda} />
          </div>
        </MotionDeck>
        <div className="operator-links">
          <a href={`${links.docs}/development/setup/#první-správce`}>První správce ↗</a>
          <a href={`${links.docs}/operations/deployment/`}>Správa serveru ↗</a>
          <a href={links.discord}>Pomoc na Discordu ↗</a>
        </div>
      </div>
    </div>
  );
}
