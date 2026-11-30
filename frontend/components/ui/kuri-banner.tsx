"use client";

import { Lightbulb } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { KURI_MOVES, type MoveName } from "./kuri-sprite";

// Colour roles → token classes. The body follows charge like the meter:
// green above 20%, amber at 20% or less (design.md §4.4).
const FIXED: Record<string, string> = {
  O: "fill-ink",
  W: "fill-surface",
  m0: "fill-surface-muted",
  m1: "fill-line",
  m2: "fill-ink-muted",
  g0: "fill-surface",
  g1: "fill-line",
  s0: "fill-ink",
  s1: "fill-ink-muted",
  sh: "fill-ink/20",
  tg: "fill-danger/60",
  Y: "fill-brand-lime",
  L: "fill-surface",
  S: "fill-brand-lime",
  H: "fill-surface",
};
const BODY_OK = { b0: "fill-brand-green", b1: "fill-success", b2: "fill-success-soft" };
const BODY_LOW = { b0: "fill-warning/60", b1: "fill-warning", b2: "fill-warning-soft" };

type KuriBannerProps = {
  /** Move Kuri settles into after saying hello. */
  move: MoveName;
  /** Drives the body colour (amber at 20% or less). */
  charge: number;
  /** Status line, always shown first. */
  tip: string;
  /** Keep the status line up instead of swapping in a random tip. */
  urgent: boolean;
  /** shortcut: fixed tip lists for now, swap in Kuri's AI when it exists. */
  insights: readonly string[];
};

const CHATTY_AFTER_MS = 5000;

function pickLine(insights: readonly string[], current: string): string {
  const pool = insights.filter((line) => line !== current);
  return pool[Math.floor(Math.random() * pool.length)] ?? current;
}

/** About as long as it takes to read the line. */
function talkMs(text: string): number {
  return Math.min(4000, Math.max(1200, text.length * 45));
}

/** True while Kuri is saying the line. Starts over when the line or turn changes. */
export function useKuriTalk(text: string, turn = 0): boolean {
  const [talk, setTalk] = useState<{ text: string; turn: number; ms: number | null }>({ text, turn, ms: talkMs(text) });
  if (talk.text !== text || talk.turn !== turn) setTalk({ text, turn, ms: talkMs(text) });

  useEffect(() => {
    if (talk.ms === null) return;
    const id = setTimeout(() => setTalk((current) => ({ ...current, ms: null })), talk.ms);
    return () => clearTimeout(id);
  }, [talk]);

  return talk.ms !== null;
}

/** Kuri and his speech bubble under the home greeting. */
export function KuriBanner({ move, charge, tip, urgent, insights }: KuriBannerProps) {
  const [said, setSaid] = useState<{ tip: string; line: string | null }>({ tip, line: null });
  // A new status (like low battery) replaces whatever tip is showing.
  if (said.tip !== tip) setSaid({ tip, line: null });
  const text = said.line ?? tip;
  const talking = useKuriTalk(text);

  // Nothing urgent? Kuri chimes in with a random tip, once.
  useEffect(() => {
    if (urgent) return;
    const id = setTimeout(() => {
      setSaid((current) => (current.line ? current : { ...current, line: pickLine(insights, current.tip) }));
    }, CHATTY_AFTER_MS);
    return () => clearTimeout(id);
  }, [urgent, insights]);

  function anotherTip() {
    setSaid({ tip, line: pickLine(insights, text) });
  }

  return (
    <section
      aria-label="Tip from Kuri"
      className="mx-4 mt-6 flex items-center gap-2 rounded-xl bg-primary-soft py-2 pr-3 pl-1"
    >
      <Kuri base={talking ? "talk" : move} charge={charge} />
      <div className="relative min-w-0 flex-1 rounded-lg bg-surface py-3 pr-2 pl-4 shadow-card">
        {/* Bubble tail, pointing left at Kuri. */}
        <span aria-hidden="true" className="absolute top-1/2 -left-1.5 size-4 -translate-y-1/2 rotate-45 rounded-xs bg-surface" />
        <div className="relative flex items-center justify-between gap-2">
          <p className="text-base font-bold text-primary">Kuri</p>
          <button
            type="button"
            onClick={anotherTip}
            aria-label="Another tip from Kuri"
            className="-my-3 flex size-11 shrink-0 items-center justify-center rounded-full text-primary transition-colors duration-150 hover:bg-primary-soft"
          >
            <Lightbulb aria-hidden="true" className="size-5" />
          </button>
        </div>
        <p aria-live="polite" className="relative pr-2 text-base text-ink">
          {text}
        </p>
      </div>
    </section>
  );
}

type KuriProps = {
  base: MoveName;
  charge: number;
  /** Size class, 96px by default. */
  className?: string;
};

// Waves hello, then settles into his base move. Holds still if motion is reduced.
export function Kuri({ base, charge, className = "size-24" }: KuriProps) {
  const [state, setState] = useState<{ base: MoveName; move: MoveName; frame: number }>({ base, move: "wave", frame: 0 });
  if (state.base !== base) {
    // Let the wave finish, unless motion is reduced (frames don't advance then).
    const finishWave = state.move === "wave" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setState(finishWave ? { ...state, base } : { base, move: base, frame: 0 });
  }

  // Next keeps this page alive after logout, so wave again on the next login.
  useLayoutEffect(() => () => setState((current) => ({ ...current, move: "wave", frame: 0 })), []);
  const { fps, frames } = KURI_MOVES[state.move];
  const current = frames[state.frame];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => {
      setState(({ move, frame }) =>
        frame + 1 < KURI_MOVES[move].frames.length ? { base, move, frame: frame + 1 } : { base, move: base, frame: 0 },
      );
    }, (current.hold * 1000) / fps);
    return () => clearTimeout(id);
  }, [base, current, fps]);

  const body = (current.charge ?? charge) <= 20 ? BODY_LOW : BODY_OK;
  const fill: Record<string, string> = { ...FIXED, ...body };

  return (
    <svg viewBox="0 0 48 48" shapeRendering="crispEdges" aria-hidden="true" className={`shrink-0 ${className}`}>
      {current.paths.map(([key, d]) => (
        <path key={key} d={d} className={fill[key]} />
      ))}
    </svg>
  );
}
