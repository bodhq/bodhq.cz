import { useEffect, useRef, useState, type RefObject } from "react";
import { demo, type Cell } from "@/content/demoSchedule";

const scenes = [
  { name: "gap", duration: 1550, day: 0 },
  { name: "blocked", duration: 2200, day: 0 },
  { name: "english", duration: 1850, day: 1 },
  { name: "drawing", duration: 1650, day: 2 },
  { name: "done", duration: 0, day: 2 },
] as const;

const duration = scenes.reduce((sum, scene) => sum + scene.duration, 0);

function keyCue(scene: (typeof scenes)[number] | undefined, cell: Cell, gap: boolean) {
  if (!scene || !demo) return;
  const { at, group } = cell;
  if (scene.name === "blocked") {
    const blocked = group === demo.blockedGroup;
    if (at === demo.last) return blocked ? "blocked" : "held";
    if (gap && blocked) return "busy";
  }
  if (scene.name === "done") {
    if (at >= demo.gap && at < demo.last) return "solved";
  } else if (scene.day > 0 && at === demo.gap + scene.day - 1) {
    return "move";
  }
  if (gap) return "gap";
}

export function useScheduleDemo(grid: RefObject<HTMLDivElement | null>) {
  const [index, setIndex] = useState(demo ? 0 : -1);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const elapsed = useRef({ index: -1, time: 0 });
  const scene = index === -1 ? undefined : scenes[index];
  const playing = Boolean(scene?.duration && visible && !paused && !reduced);

  useEffect(() => {
    const target = grid.current?.querySelector(`[data-slot="${demo?.gap}"]`);
    if (!target) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => {
      setVisible(inView && !document.hidden);
      setReduced(motion.matches);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.75;
        sync();
      },
      { threshold: 0.75, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(target);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [grid]);

  // cas mimo obrazovku ani rucni pauza neukroji nic z prave zobrazene sceny
  useEffect(() => {
    if (!playing || !scene) return;
    if (elapsed.current.index !== index) elapsed.current = { index, time: 0 };
    const start = performance.now();
    const timer = window.setTimeout(
      () => {
        setIndex((current) => (current === index ? current + 1 : current));
      },
      Math.max(0, scene.duration - elapsed.current.time),
    );
    return () => {
      clearTimeout(timer);
      elapsed.current.time += performance.now() - start;
    };
  }, [playing, index, scene]);

  function toggle() {
    if (!scene) return;
    if (!visible)
      grid.current?.scrollIntoView({
        block: "center",
        behavior: reduced ? "instant" : "smooth",
      });
    if (reduced) {
      setIndex(scene.name === "done" ? 0 : scenes.length - 1);
    } else if (scene.name === "done") {
      setIndex(0);
      setPaused(false);
    } else {
      setPaused(playing);
    }
  }

  return {
    scene,
    playing,
    duration,
    cue: (cell: Cell, gap: boolean) => keyCue(scene, cell, gap),
    reduced,
    toggle,
    stop: () => setIndex(-1),
    reset: () => {
      if (!demo) return;
      elapsed.current = { index: -1, time: 0 };
      setPaused(true);
      setIndex(0);
    },
  };
}
