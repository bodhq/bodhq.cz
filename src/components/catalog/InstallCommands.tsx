"use client";

import { Fragment, useState } from "react";
import { agendaContent, setupCommands, links, requirements, type AgendaId } from "@/content/site";
import { Button } from "../Button";
import { MotionDeck } from "../MotionDeck";
import { AgendaKeypad } from "./ModuleAssembly";
import styles from "./InstallCommands.module.css";

function InstallTerminal({ agenda }: { agenda: AgendaId }) {
  const [copyResult, setCopyResult] = useState<string>();
  const selected = agendaContent[agenda];
  const names = [...requirements[agenda], agenda]
    .map((id) => agendaContent[id as AgendaId].name)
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
        <span>Vybraný modul a jeho závislosti</span> <strong aria-live="polite">{names}</strong>
        {agenda !== "core" && (
          <a className="text-link" href={`/moduly#${agenda}`}>
            Detail v katalogu →
          </a>
        )}
        {selected.guide && (
          <a className="text-link" href={`${links.docs}/${selected.guide}/`}>
            Nápověda pro modul {selected.name} ↗
          </a>
        )}
        <strong role="status">{copyResult}</strong>
      </div>
    </>
  );
}

export function InstallCommands() {
  const [agenda, setAgenda] = useState<AgendaId>("timetable");
  return (
    <div className={styles.setup}>
      <AgendaKeypad value={agenda} onChange={setAgenda} />
      <div>
        <MotionDeck className={styles.console} stable>
          <div className="terminal" data-face>
            <InstallTerminal agenda={agenda} />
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
