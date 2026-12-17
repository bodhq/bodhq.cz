"use client";

import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useDeckMotion } from "./useDeckMotion";

type Props = {
  className?: string;
  children: ReactNode;
  stable?: boolean;
  onSwipe?: (step: number) => void;
};

function navigateKeys(event: KeyboardEvent<HTMLDivElement>) {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey
  )
    return;
  const key = event.target;
  if (!(key instanceof HTMLElement) || !key.matches('[data-face] > [data-variant="keycap"]'))
    return;
  const face = key.parentElement!;
  const keys = Array.from(
    face.querySelectorAll<HTMLElement>(':scope > [data-variant="keycap"]'),
  );
  const index = keys.indexOf(key);
  const last = keys.length - 1;
  const radio = key.getAttribute("role") === "radio";
  const columns = radio ? getComputedStyle(face).gridTemplateColumns.split(" ").length : 1;
  let next;
  switch (event.key) {
    case "ArrowRight":
      next = index + 1;
      break;
    case "ArrowLeft":
      next = index - 1;
      break;
    case "ArrowDown":
      next = index === last ? 0 : Math.min(index + columns, last);
      break;
    case "ArrowUp":
      next = index < columns ? last : index - columns;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = last;
      break;
    default:
      return;
  }
  event.preventDefault();
  const target = keys[(next + keys.length) % keys.length];
  if (radio) target.click();
  target.focus();
}

export function MotionDeck({ children, className, onSwipe, stable }: Props) {
  const { element, move, freeze } = useDeckMotion();
  const swipe = useRef<{ id: number; x: number; y: number; dx?: number } | null>(null);
  const suppress = useRef(false);

  function follow(currentTarget: HTMLElement, clientX: number, clientY: number) {
    const bounds = currentTarget.getBoundingClientRect();
    const x = (clientX - bounds.left) / bounds.width - 0.5;
    const y = (clientY - bounds.top) / bounds.height - 0.5;
    move(x * 5, y * -4);
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    suppress.current = false;
    if (event.pointerType === "mouse" || stable) {
      // pri tazeni nebo kopirovani zustava cil presne pod ukazatelem
      freeze();
      return;
    }
    follow(event.currentTarget, event.clientX, event.clientY);
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function track(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    if (!event.buttons) return follow(event.currentTarget, event.clientX, event.clientY);
    const gesture = swipe.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (gesture.dx === undefined) {
      if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    gesture.dx = dx;
    move((dx / event.currentTarget.clientWidth) * 8, 0);
  }

  function reset() {
    swipe.current = null;
    move(0, 0);
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    const dx = swipe.current?.dx;
    if (dx !== undefined) {
      suppress.current = true;
      if (Math.abs(dx) > 36) onSwipe?.(-Math.sign(dx));
    }
    if (event.pointerType !== "mouse") reset();
    else if (!event.currentTarget.matches(":hover")) reset();
  }

  return (
    <div
      ref={element}
      data-deck=""
      className={className}
      onKeyDown={navigateKeys}
      onFocus={({ currentTarget, target }) => {
        if (!target.matches(".ui-button:focus-visible")) return;
        const bounds = target.getBoundingClientRect();
        follow(currentTarget, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
      }}
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget) && !swipe.current) reset();
      }}
      onPointerDownCapture={start}
      onPointerMove={track}
      onPointerUp={finish}
      onPointerCancel={reset}
      onPointerLeave={() => {
        if (!swipe.current) reset();
      }}
      onClickCapture={(event) => {
        if (event.detail && suppress.current) {
          event.preventDefault();
          event.stopPropagation();
          suppress.current = false;
        }
      }}
    >
      {children}
    </div>
  );
}
