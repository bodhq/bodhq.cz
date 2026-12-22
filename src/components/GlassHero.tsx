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
    // na dotykovem displeji ponechame jedinou hotovou kresbu z css
    const animated = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const narrow = matchMedia("(max-width: 900px)");
    let dispose: (() => void) | undefined;
    let version = 0;

    async function setup() {
      if (!area || !copy) return;
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (!animated.matches) return;
      if (narrow.matches) {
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
    narrow.addEventListener("change", setup);
    animated.addEventListener("change", setup);
    return () => {
      version++;
      narrow.removeEventListener("change", setup);
      animated.removeEventListener("change", setup);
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
        <div className={styles.mark} data-light="mark" />
      </div>
    </div>
  );
}
