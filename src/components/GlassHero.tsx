"use client";

import { useEffect, useRef } from "react";
import styles from "./GlassHero.module.css";

function mountArtwork(area: HTMLElement, copy: Element) {
  area.dataset.artwork = "";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const native =
    CSS.supports("animation-timeline: view()") && CSS.supports("animation-range: contain");
  // starsi prohlizece posouvaji stejne klicove snimky rucne
  const animations = native || reduced ? [] : area.getAnimations({ subtree: true });
  let top = 0;
  let travel = 1;
  let last = -1;

  function scroll() {
    const position = Math.min(1, Math.max(0, (scrollY - top) / travel));
    if (last === position) return;
    last = position;
    for (const animation of animations) animation.currentTime = position * 1000;
  }

  function resize() {
    area.style.setProperty("--copy-height", `${copy.getBoundingClientRect().height}px`);
    if (animations.length) {
      const bounds = area.getBoundingClientRect();
      top = bounds.top + scrollY;
      travel = Math.max(1, bounds.height - area.firstElementChild!.clientHeight);
      scroll();
    }
  }

  const layout = new ResizeObserver(resize);
  layout.observe(copy);
  layout.observe(area);
  resize();
  if (animations.length) window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", scroll);
    layout.disconnect();
    delete area.dataset.artwork;
    area.style.removeProperty("--copy-height");
  };
}

export function GlassHero() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = track.current;
    const copy = area?.previousElementSibling;
    if (!area || !copy) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let version = 0;

    async function setup() {
      if (!area || !copy) return;
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (reduced.matches) {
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
    reduced.addEventListener("change", setup);
    return () => {
      version++;
      reduced.removeEventListener("change", setup);
      dispose?.();
    };
  }, []);

  return (
    <div ref={track} aria-hidden="true" className={styles.track}>
      <div className={styles.stage}>
        <div className={styles.glass} />
        <div className={styles.mark} />
      </div>
    </div>
  );
}
