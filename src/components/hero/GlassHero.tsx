"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { mountTouchGlass } from "./touch-glass";
import { mountArtwork } from "./glass-motion";
import styles from "./GlassHero.module.css";

export function GlassHero({ children }: { children: ReactNode }) {
  const copyRef = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = track.current;
    const copy = copyRef.current;
    if (!area || !copy) return;
    const animated = matchMedia("(prefers-reduced-motion: no-preference)");
    const touch = matchMedia("(hover: none), (pointer: coarse), (pointer: none)");
    const narrow = matchMedia("(max-width: 900px)");
    let dispose: (() => void) | undefined;
    let version = 0;

    async function setup() {
      if (!area || !copy) return;
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (!animated.matches) return;
      if (touch.matches) {
        dispose = mountTouchGlass(area, copy);
        return;
      }
      if (narrow.matches) {
        dispose = mountArtwork(area, copy);
        return;
      }
      const glass = await import("./glass").catch(() => undefined);
      if (current !== version) return;
      const fallback = () => {
        dispose?.();
        dispose = mountArtwork(area, copy);
      };
      dispose = glass?.mountGlass(area, copy, fallback) ?? mountArtwork(area, copy);
    }

    setup();
    touch.addEventListener("change", setup);
    narrow.addEventListener("change", setup);
    animated.addEventListener("change", setup);
    return () => {
      version++;
      touch.removeEventListener("change", setup);
      narrow.removeEventListener("change", setup);
      animated.removeEventListener("change", setup);
      dispose?.();
    };
  }, []);

  return (
    <>
      <div className="hero-copy shell" ref={copyRef}>{children}</div>
      <div ref={track} aria-hidden="true" className={styles.track}>
        <div className={styles.stage}>
          {[0, 1, 1, 2, 2, 3, 3, 4].map((texture, depth) => (
            <div key={depth} data-texture={texture} />
          ))}
          <div data-texture="5" data-light="reflection" />
          <div className={styles.mark} data-light="mark" />
        </div>
      </div>
    </>
  );
}
