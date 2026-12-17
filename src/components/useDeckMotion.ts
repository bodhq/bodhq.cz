"use client";

import { useCallback, useEffect, useRef } from "react";

export function useDeckMotion() {
  const element = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const previous = useRef(0);
  const motion = useRef({ x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 });
  const reduced = useRef<MediaQueryList | null>(null);

  const render = useCallback(() => {
    element.current?.style.setProperty("--pointer-x", `${motion.current.x}deg`);
    element.current?.style.setProperty("--pointer-y", `${motion.current.y}deg`);
  }, []);

  const tick = useCallback(
    function advance(time: number) {
      const state = motion.current;
      let remaining = Math.min((time - previous.current) / 1000, 0.032);
      previous.current = time;
      while (remaining > 0) {
        const dt = Math.min(remaining, 0.008);
        state.vx += ((state.targetX - state.x) * 260 - state.vx * 30) * dt;
        state.vy += ((state.targetY - state.y) * 260 - state.vy * 30) * dt;
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        remaining -= dt;
      }
      if (
        Math.abs(state.x - state.targetX) +
          Math.abs(state.y - state.targetY) +
          Math.abs(state.vx) +
          Math.abs(state.vy) <
        0.015
      ) {
        state.x = state.targetX;
        state.y = state.targetY;
        state.vx = 0;
        state.vy = 0;
        frame.current = 0;
      } else {
        frame.current = requestAnimationFrame(advance);
      }
      render();
    },
    [render],
  );

  const move = useCallback(
    (x: number, y: number) => {
      if (reduced.current?.matches) return;
      motion.current.targetX = Math.max(-3, Math.min(3, x));
      motion.current.targetY = Math.max(-3, Math.min(3, y));
      if (!frame.current) {
        previous.current = performance.now();
        frame.current = requestAnimationFrame(tick);
      }
    },
    [tick],
  );

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = query;
    const stop = () => {
      if (!query.matches) return;
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      motion.current = { x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 };
      render();
    };
    query.addEventListener("change", stop);
    return () => {
      query.removeEventListener("change", stop);
      cancelAnimationFrame(frame.current);
    };
  }, [render]);

  function freeze() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    const state = motion.current;
    state.targetX = state.x;
    state.targetY = state.y;
    state.vx = state.vy = 0;
  }
  return { element, move, freeze };
}
