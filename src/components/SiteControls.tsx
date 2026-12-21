"use client";

import { useEffect, useState } from "react";
import { bindButtonInteractions } from "@/lib/vendor/button-interactions";
import { Button } from "./Button";

export function ButtonInteractions() {
  useEffect(() => bindButtonInteractions(), []);
  return null;
}

export function ThemeToggle() {
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      try {
        const preference = localStorage.getItem("bod-theme");
        document.documentElement.classList.toggle(
          "dark",
          preference ? preference === "dark" : system.matches,
        );
      } catch {}
    };
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return (
    <Button
      size="icon"
      aria-label="Přepnout a zapamatovat světlý nebo tmavý vzhled"
      title="Přepnout a zapamatovat vzhled"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("bod-theme", dark ? "dark" : "light");
        } catch {}
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
      </svg>
    </Button>
  );
}

export function ResetTheme() {
  const [message, setMessage] = useState("");
  return (
    <div className="theme-reset">
      <Button
        size="sm"
        onClick={() => {
          try {
            localStorage.removeItem("bod-theme");
            document.documentElement.classList.toggle(
              "dark",
              matchMedia("(prefers-color-scheme: dark)").matches,
            );
            setMessage("Uložená volba byla odstraněna.");
          } catch {
            setMessage("Prohlížeč nepovolil změnu. Smažte data webu v jeho nastavení.");
          }
        }}
      >
        Použít vzhled zařízení
      </Button>
      <span role="status">{message}</span>
    </div>
  );
}
