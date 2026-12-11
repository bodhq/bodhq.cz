"use client";

import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { useId, useRef, useState } from "react";
import { agendas } from "@/content/site";
import { useDeckMotion } from "./useDeckMotion";

const layers = [
  { id: "core", name: "Jádro", description: "Společné účty, přihlašování a oprávnění.", records: ["Přihlašování", "Role", "Oprávnění"], dependencies: [] as readonly string[] },
  ...agendas.map((agenda) => ({
    id: agenda.id,
    name: agenda.name,
    description: agenda.description,
    records: agenda.records as readonly string[],
    dependencies: agenda.dependencies as readonly string[],
  })),
];

export function ModuleAssembly() {
  const id = useId();
  const [active, setActive] = useState(layers.findIndex((layer) => layer.id === "timetable"));
  const [dragging, setDragging] = useState(false);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const gesture = useRef<{ id: number; x: number; y: number; dx: number; horizontal: boolean } | null>(null);
  const suppressClick = useRef(false);
  const { element, move } = useDeckMotion();

  const select = (index: number) => setActive((index + layers.length) % layers.length);
  const activate = (index: number, button: HTMLButtonElement) => {
    select(index);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const animation of button.getAnimations()) {
      if (animation.id === "hero-card-press") animation.cancel();
    }
    const animation = button.animate([
      { transform: "translateY(2px)" },
      { transform: "translateY(-0.5px)", offset: 0.65 },
      { transform: "translateY(0)" },
    ], { duration: 240, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    animation.id = "hero-card-press";
  };
  const reset = () => {
    gesture.current = null;
    setDragging(false);
    move(0, 0);
  };
  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (event.pointerType === "mouse") return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, horizontal: false };
  };
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.pointerType === "mouse") {
      move(((event.clientX - bounds.left) / bounds.width - 0.5) * 5, ((event.clientY - bounds.top) / bounds.height - 0.5) * -4);
      return;
    }
    const current = gesture.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (!current.horizontal && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      current.horizontal = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    if (current.horizontal) {
      current.dx = dx;
      move(dx / bounds.width * 8, 0);
    }
  };
  const pointerUp = () => {
    const current = gesture.current;
    if (current?.horizontal) {
      suppressClick.current = true;
      if (Math.abs(current.dx) > 36) setActive((index) => (index + (current.dx < 0 ? 1 : -1) + layers.length) % layers.length);
    }
    reset();
  };
  const navigate = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (["ArrowRight", "ArrowDown"].includes(event.key)) next = (active + 1) % layers.length;
    else if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = (active - 1 + layers.length) % layers.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = layers.length - 1;
    else return;
    event.preventDefault();
    select(next);
    cards.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div id="agendy" className="hero-diagram" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={reset} onPointerLeave={() => { if (!gesture.current) move(0, 0); }} onClickCapture={(event) => {
      if (suppressClick.current) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }
    }}>
      <figure aria-labelledby="assembly-caption">
        <div className="module-assembly" ref={element} data-dragging={dragging || undefined} role="radiogroup" aria-label="Jádro a školní agendy" onKeyDown={navigate}>
          <ol className="module-layers">
            {layers.map((layer, index) => (
              <li className="module-layer" key={layer.id} data-active={active === index || undefined} style={{ "--layer": index } as CSSProperties}>
                <button
                  ref={(node) => { cards.current[index] = node; }}
                  type="button"
                  className="module-layer-button"
                  role="radio"
                  aria-checked={active === index}
                  aria-label={layer.name}
                  aria-describedby={`${id}-${layer.id}`}
                  tabIndex={active === index ? 0 : -1}
                  onClick={(event) => activate(index, event.currentTarget)}
                >
                  <span className="layer-heading">
                    <span className="layer-number">{String(index).padStart(2, "0")}</span>
                    <strong>{layer.name}</strong>
                    <code>{layer.id}</code>
                  </span>
                  <span className="layer-details" id={`${id}-${layer.id}`}>
                    <span className="layer-details-content">
                      <span className="layer-description">{layer.description}</span>
                      <span className="record-flow layer-records">{layer.records.map((record) => <span key={record}>{record}</span>)}</span>
                      <span className="layer-dependencies">{layer.dependencies.length ? `Navazuje na: ${layer.dependencies.join(", ")}` : "Společný základ systému"}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <figcaption id="assembly-caption">
          <span><strong>Jeden základ. Vlastní sestava.</strong><br />Vyberte agendu a prohlédněte si, co zahrnuje.</span>
          <span className="assembly-position" aria-hidden="true">{active + 1} / {layers.length}</span>
        </figcaption>
        <p className="assembly-touch-hint">Klepněte na agendu nebo táhněte do strany.</p>
      </figure>
    </div>
  );
}
