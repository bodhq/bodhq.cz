"use client";

import { useEffect, useRef } from "react";
import { createGlass } from "@/lib/glass";
import styles from "./GlassHero.module.css";

export function GlassHero() {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const area = track.current;
    const element = canvas.current;
    const copy = area?.previousElementSibling;
    if (!area || !element || !copy) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scene = createGlass(element);
    if (!scene) {
      area.dataset.fallback = "";
      return;
    }
    const titleExit = 0.46;
    let rendered: number | undefined;
    let travel = 1;
    let start = 0;

    // stejna poloha stranky znamena stejny snimek v obou smerech
    function paint() {
      if (!scene) return;
      const progress = reduced.matches
        ? 0.7
        : Math.min(1, Math.max(0, (scrollY - start) / travel));
      if (rendered === progress) return;
      rendered = progress;
      scene.draw(progress);
    }

    function refresh() {
      scene?.theme();
      rendered = undefined;
      paint();
    }

    function resize() {
      if (!scene || !area || !element || !copy) return;
      delete area.dataset.fallback;
      const copyHeight = copy.getBoundingClientRect().height;
      const bounds = area.getBoundingClientRect();
      const stickyTravel = bounds.height - element.clientHeight;
      const top = bounds.top + scrollY;
      const distance = Math.max(1, top + stickyTravel);
      // u nizkych displeju zacne odjezd kamery az po odrolovani casti textu
      const overflow = top + copyHeight - titleExit * distance;
      start = Math.min(distance - 1, Math.max(0, overflow / (1 - titleExit)));
      travel = distance - start;
      scene.resize(copyHeight, stickyTravel, travel);
      refresh();
      area.dataset.ready = "";
    }

    function lost(event: Event) {
      event.preventDefault();
      scene = undefined;
      if (area) {
        delete area.dataset.ready;
        area.dataset.fallback = "";
      }
    }

    function restore() {
      scene = createGlass(element!);
      resize();
    }

    const layout = new ResizeObserver(resize);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    layout.observe(area);
    layout.observe(copy);
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", restore);
    window.addEventListener("scroll", paint, { passive: true });
    reduced.addEventListener("change", resize);
    resize();
    return () => {
      layout.disconnect();
      theme.disconnect();
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", restore);
      window.removeEventListener("scroll", paint);
      reduced.removeEventListener("change", resize);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={track} aria-hidden="true" className={styles.track}>
      <canvas ref={canvas} className={styles.stage} />
    </div>
  );
}
