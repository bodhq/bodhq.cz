"use client";

import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  demo,
  initialDay,
  groups,
  times,
  stats,
  preview,
  type Cell,
  type Day,
} from "@/content/demoSchedule";
import { Button } from "./Button";
import { MotionDeck } from "./MotionDeck";
import { useScheduleDemo } from "./useScheduleDemo";
import styles from "./TimetablePreview.module.css";

type Drag = { id: number; x: number; y: number; source: Cell; moving: boolean };
const groupNames = ["A", "B"];

function positions(grid: HTMLDivElement) {
  const values = new Map<string, DOMRect>();
  for (const tile of grid.querySelectorAll<HTMLElement>("[data-lesson]")) {
    values.set(tile.dataset.lesson!, tile.getBoundingClientRect());
  }
  return values;
}

export function TimetablePreview() {
  const [history, setHistory] = useState<Day[]>([initialDay]);
  const [cursor, setCursor] = useState(0);
  const [paired, setPaired] = useState(true);
  const [source, setSource] = useState<Cell>();
  const [over, setOver] = useState<number>();
  const [notice, setNotice] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, DOMRect> | null>(null);
  const drag = useRef<Drag | null>(null);
  const skipClick = useRef(false);
  const playback = useScheduleDemo(grid);
  const scene = playback.scene;
  const showing = scene && demo;
  const day = showing ? showing.days[scene.day] : history[cursor];
  const finished = scene?.name === "done";

  function takeOver() {
    if (!showing) return;
    setHistory(showing.days.slice(0, scene.day + 1));
    setCursor(scene.day);
    playback.stop();
  }

  function tryManually() {
    playback.stop();
    setHistory([initialDay]);
    setCursor(0);
    clear();
  }

  const metrics = groups.map((group) => stats(day, group));
  const complete = metrics.every((m) => !m.gaps.length);
  const plans = source && day.map((_, to) => preview(day, source, to, paired));
  const hovered = over === undefined || over === source?.at ? undefined : plans?.[over];
  const outlook = hovered?.next ? groups.map((group) => stats(hovered.next, group)) : metrics;

  function clear() {
    if (drag.current?.moving) skipClick.current = true;
    setSource(undefined);
    setOver(undefined);
    setNotice("");
    drag.current = null;
    grid.current?.style.removeProperty("--drag-x");
    grid.current?.style.removeProperty("--drag-y");
    grid.current?.removeAttribute("data-drag");
  }

  function go(index: number) {
    before.current = positions(grid.current!);
    clear();
    setCursor(index);
  }

  // pri vymene se kazdy listek vraci z predchozi polohy k vlastnimu novemu casu
  useLayoutEffect(() => {
    const origins = before.current;
    before.current = null;
    if (!origins || !grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    for (const node of grid.current.querySelectorAll<HTMLElement>("[data-lesson]")) {
      const start = origins.get(node.dataset.lesson!);
      if (!start) continue;
      const end = node.getBoundingClientRect();
      const dx = start.left - end.left;
      const dy = start.top - end.top;
      if (Math.abs(dx) + Math.abs(dy) < 2) continue;
      node.parentElement!.animate(
        [
          { translate: `${dx}px ${dy}px`, zIndex: 3 },
          { translate: "0 0", zIndex: 3 },
        ],
        { duration: 320, easing: "cubic-bezier(.22,.9,.28,1.05)" },
      );
    }
  }, [day]);

  function drop(from: Cell, to: number) {
    if (from.at === to) {
      clear();
      return;
    }
    const plan = preview(day, from, to, paired);
    if (!plan.next) {
      setSource(from);
      setOver(to);
      return;
    }
    go(cursor + 1);
    setHistory([...history.slice(0, cursor + 1), plan.next]);
    setNotice(
      plan.swap
        ? `Hodiny ${from.at + 1} a ${to + 1} jsou prohozené.`
        : `Přesunuto na ${to + 1}. hodinu.`,
    );
  }

  function choose(cell: Cell) {
    if (source && (paired || source.group === cell.group)) return drop(source, cell.at);
    clear();
    if (day[cell.at][cell.group]) setSource(cell);
    else setNotice("Nejdřív vyberte hodinu, kterou chcete přesunout.");
  }

  function start(event: PointerEvent<HTMLButtonElement>, cell: Cell) {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.pointerType === "touch" && !event.currentTarget.dataset.selected) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      source: cell,
      moving: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, cell: Cell) {
    if (!event.key.startsWith("Arrow")) return;
    const horizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const across =
      getComputedStyle(grid.current!).getPropertyValue("--timeline").trim() === "horizontal";
    const at = cell.at + (across === horizontal ? step : 0);
    const group = cell.group + (across === horizontal ? 0 : step);
    event.preventDefault();
    grid
      .current!.querySelector<HTMLButtonElement>(`[data-slot="${at}"][data-group="${group}"]`)
      ?.focus();
  }

  function targetAt(event: PointerEvent<HTMLButtonElement>) {
    const target = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>("[data-slot]");
    if (
      target &&
      grid.current?.contains(target) &&
      (paired || Number(target.dataset.group) === drag.current?.source.group)
    )
      return Number(target.dataset.slot);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId || !grid.current) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (!current.moving && Math.hypot(dx, dy) < 6) return;
    if (!current.moving) {
      current.moving = true;
      setSource(current.source);
      setNotice("");
      grid.current.dataset.drag = "true";
    }
    grid.current.style.setProperty("--drag-x", dx + "px");
    grid.current.style.setProperty("--drag-y", dy + "px");
    setOver(targetAt(event));
  }

  function finish(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    if (!current.moving) {
      drag.current = null;
      return;
    }
    const target = targetAt(event);
    drag.current = null;
    skipClick.current = true;
    if (target === undefined) clear();
    else drop(current.source, target);
    grid.current?.removeAttribute("data-drag");
  }

  function feedback() {
    if (showing) {
      switch (scene.name) {
        case "gap":
          return "Pátou hodinu mají obě skupiny okno.";
        case "blocked":
          return showing.conflict;
        case "english":
          return "Angličtina se přesune na pátou hodinu.";
        case "drawing":
          return "Šestou hodinu už je učebna DRA02 volná.";
        case "done":
          return "Bez oken. Obě skupiny končí o 55 minut dřív.";
      }
    }
    if (hovered?.error) return hovered.error;
    if (hovered)
      return hovered.swap
        ? `Vyměnit s ${over! + 1}. hodinou`
        : `Přesunout na ${over! + 1}. hodinu`;
    if (source) return "Vyberte nový čas. Obsazené hodiny se prohodí.";
    if (complete) return "Obě skupiny mají výuku bez oken.";
    if (notice) return notice;
    return "Vyberte nebo přetáhněte hodinu. Zkuste třeba češtinu.";
  }

  return (
    <MotionDeck className={styles.stage} stable>
      <div
        className={styles.board}
        data-face
        data-scene={scene?.name}
        data-playing={playback.playing || undefined}
        role="group"
        aria-label="Ukázkový rozvrh třídy 1.LA"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            takeOver();
            clear();
          }
        }}
      >
        <div className={styles.header}>
          <strong>
            1.LA <span>Pondělí</span>
          </strong>
          <label className={styles.pair}>
            <input
              type="checkbox"
              checked={paired}
              onChange={() => {
                clear();
                takeOver();
                setPaired(!paired);
              }}
            />
            <span aria-hidden="true" />
            Přesouvat obě skupiny
          </label>
          <div className={styles.actions}>
            {showing ? (
              <>
                <PlaybackButton playback={playback} />
                <Button size="sm" variant="primary" onClick={tryManually}>
                  Zkusit ručně
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="icon"
                  aria-label="Zpět"
                  title="Zpět"
                  disabled={cursor === 0}
                  onClick={() => go(cursor - 1)}
                >
                  <Undo />
                </Button>
                <Button
                  size="icon"
                  aria-label="Znovu"
                  title="Znovu"
                  disabled={cursor === history.length - 1}
                  onClick={() => go(cursor + 1)}
                >
                  <Undo redo />
                </Button>
                <Button
                  size="sm"
                  disabled={!demo && !cursor && !source}
                  onClick={() => {
                    go(0);
                    setHistory([initialDay]);
                    setPaired(true);
                    playback.reset();
                  }}
                >
                  Od začátku
                </Button>
              </>
            )}
          </div>
        </div>
        <div
          className={styles.grid}
          ref={grid}
          onFocusCapture={takeOver}
          onPointerDownCapture={() => {
            takeOver();
            skipClick.current = false;
          }}
          onPointerLeave={() => {
            if (!drag.current) setOver(undefined);
          }}
        >
          {groups.map((group) => (
            <strong
              key={group}
              className={styles.group}
              style={{ "--group": group + 2 } as CSSProperties}
            >
              {groupNames[group]}
            </strong>
          ))}
          {day.map((row, at) => (
            <Fragment key={at}>
              <span className={styles.time} style={{ "--period": at + 2 } as CSSProperties}>
                <strong>{at + 1}.</strong> {times[at][0]}
              </span>
              {groups.map((group) => {
                const lesson = row[group];
                const cell = { at, group };
                const affected = source && (paired || source.group === group);
                const lifted = affected && source.at === at;
                const candidate = affected && !lifted ? plans?.[at] : undefined;
                const gap = metrics[group].gaps.includes(at);
                const name = lesson
                  ? `${lesson.code}, ${lesson.teacher}, ${lesson.room}`
                  : gap
                    ? "Okno"
                    : "Volno";
                return (
                  <Button
                    key={group}
                    variant="keycap"
                    className={styles.cell}
                    style={{ "--period": at + 2, "--group": group + 2 } as CSSProperties}
                    data-slot={at}
                    data-cue={playback.cue(cell, gap)}
                    data-empty={!lesson || undefined}
                    data-group={group}
                    data-selected={lifted || undefined}
                    data-action={
                      candidate &&
                      (candidate.error ? "conflict" : candidate.swap ? "swap" : "free")
                    }
                    data-over={(!!candidate && over === at) || undefined}
                    aria-label={`Skupina ${groupNames[group]}, ${at + 1}. hodina v ${times[at][0]}, ${name}. ${candidate?.error ?? ""}`}
                    aria-pressed={!!lifted}
                    onPointerDown={lesson ? (event) => start(event, cell) : undefined}
                    onKeyDown={(event) => navigate(event, cell)}
                    onPointerMove={move}
                    onPointerUp={finish}
                    onPointerCancel={() => {
                      if (drag.current?.moving) clear();
                      else drag.current = null;
                    }}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse" && !drag.current)
                        setOver(affected ? at : undefined);
                    }}
                    onFocus={() => {
                      if (!drag.current) setOver(affected ? at : undefined);
                    }}
                    onClick={(event) => {
                      if (!event.detail || !skipClick.current) choose(cell);
                    }}
                  >
                    {lesson ? (
                      <span
                        className={styles.tile}
                        key={lesson.teacher}
                        data-lesson={lesson.teacher}
                      >
                        <strong>{lesson.code}</strong>
                        <span>{lesson.teacher}</span>
                        <small>{lesson.room}</small>
                      </span>
                    ) : (
                      <span className={styles.empty}>{gap ? "Okno" : "Volno"}</span>
                    )}
                  </Button>
                );
              })}
            </Fragment>
          ))}
        </div>
        <div
          className={styles.status}
          role="status"
          data-error={scene?.name === "blocked" || !!hovered?.error || undefined}
          data-done={(showing ? finished : !source && complete) || undefined}
        >
          <p key={scene?.name}>{feedback()}</p>
          {showing ? (
            <div className={styles.finish}>
              Konec výuky
              {finished && (
                <>
                  <s>{times[showing.last][1]}</s>
                  <span aria-hidden="true">→</span>
                </>
              )}
              <strong>{finished ? metrics[0].last : times[showing.last][1]}</strong>
            </div>
          ) : (
            <div className={styles.metrics}>
              {outlook.map((m, i) => (
                <span
                  key={i}
                  data-changed={
                    (hovered?.next &&
                      (m.first !== metrics[i].first ||
                        m.last !== metrics[i].last ||
                        m.gaps.length !== metrics[i].gaps.length)) ||
                    undefined
                  }
                >
                  <strong>{groupNames[i]}</strong> {m.first}–{m.last}{" "}
                  <span>
                    {m.gaps.length === 0
                      ? "Bez oken"
                      : m.gaps.length === 1
                        ? "1 okno"
                        : `${m.gaps.length} okna`}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </MotionDeck>
  );
}

function PlaybackButton({ playback }: { playback: ReturnType<typeof useScheduleDemo> }) {
  const { scene, reduced, playing, toggle } = playback;
  const finished = scene?.name === "done";
  const label = reduced
    ? finished
      ? "Zobrazit původní rozvrh"
      : "Ukázat řešení"
    : finished
      ? "Přehrát znovu"
      : playing
        ? "Pozastavit"
        : "Přehrát";
  return (
    <Button
      className={styles.playButton}
      size="sm"
      onClick={toggle}
      title={label}
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="18" height="18">
        {!finished && !reduced && (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10.5" opacity=".22" />
            <circle
              className={styles.progress}
              cx="12"
              cy="12"
              r="10.5"
              pathLength="1"
              transform="rotate(-90 12 12)"
              style={{ animationDuration: playback.duration + "ms" }}
            />
          </g>
        )}
        {finished ? (
          <path
            d="M4 4v6h6M4 10a8 8 0 1 1 1.6 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : playing ? (
          <path d="M8 7h3v10H8zM13 7h3v10h-3z" />
        ) : (
          <path d="M9 6.5l9 5.5-9 5.5Z" />
        )}
      </svg>
      <span className={styles.playLabel}>{label}</span>
    </Button>
  );
}

function Undo({ redo = false }: { redo?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: redo ? "scaleX(-1)" : undefined }}
    >
      <path d="M9 5 3 11l6 6M4 11h10q7 0 7 8" />
    </svg>
  );
}
