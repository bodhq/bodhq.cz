"use client";

import { useEffect, useState } from "react";
import { bindButtonInteractions } from "@/lib/vendor/button-interactions";
import { Button } from "./Button";
import { installCommands } from "@/content/site";

export function ThemeToggle() {
  useEffect(() => bindButtonInteractions(), []);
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
