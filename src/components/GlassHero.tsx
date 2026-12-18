"use client";

import { useEffect, useRef } from "react";
import { mountArtwork } from "@/lib/glass-motion";
import styles from "./GlassHero.module.css";

export function GlassHero() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = track.current;
    const copy = area?.previousElementSibling;
    if (!area || !copy) return;
    const touch = matchMedia("(any-pointer: coarse), (max-width: 900px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let version = 0;

    async function setup() {
      if (!area || !copy) return;
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (reduced.matches) return;
      if (touch.matches) {
        dispose = mountArtwork(area, copy);
        return;
      }
      const glass = await import("@/lib/glass").catch(() => undefined);
      if (current !== version) return;
      const fallback = () => {
        dispose?.();
        dispose = mountArtwork(area, copy);
      };
      dispose = glass?.mountGlass(area, copy, fallback) ?? mountArtwork(area, copy);
    }

    setup();
    touch.addEventListener("change", setup);
    reduced.addEventListener("change", setup);
    return () => {
      version++;
      touch.removeEventListener("change", setup);
      reduced.removeEventListener("change", setup);
      dispose?.();
    };
  }, []);

  return (
    <div ref={track} aria-hidden="true" className={styles.track}>
      <div className={styles.stage}>
        {[0, 1, 1, 2, 2, 3, 3, 4].map((texture, depth) => (
          <div key={depth} data-texture={texture} />
        ))}
        <div data-texture="5" data-light="reflection" />
        <div className={styles.rim} data-light="rim" />
        <div className={styles.mark} data-light="mark" />
      </div>
    </div>
  );
}
