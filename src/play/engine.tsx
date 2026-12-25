import { useEffect } from "react";
import { buzz, sound, type Song } from "./fx";
import { shuffled } from "./random";
import { SUBJECT } from "./identity";

export const song: Song = {
  bpm: 96, root: 60, scale: [0, 2, 4, 5, 7, 9, 11],
  bass: [0, null, null, null, 4, null, null, null, 3, null, null, null, 4, null, 2, null],
  lead: [4, null, 7, null, 9, null, 7, null, 5, null, 4, null, 2, null, null, null, 4, null, 5, null, 7, null, 5, null, 4, null, 2, null, 0, null, null, null],
  drums: "k---h---s---h---", bassWave: "sine", leadWave: "triangle", volume: 0.7,
};

const stamps = ["LOAN", "REF", "ARTS", "SCI", "VOL", "MAP", "LAW", "MED", "ENG", "EDU"];
const INKS = ["#b8322a", "#1f4a8a", "#2b6b3f", "#7a3b8c", "#a35a10"];
const TRIES = [9, 12, 15];
function deck(level: number) {
  const chosen = stamps.slice(0, [4, 6, 8][level]);
  return shuffled([...chosen, ...chosen]);
}
export function fresh(level = 0, score = 0) {
  return { cards: deck(level), opened: [] as number[], paired: [] as number[], seen: [] as number[], level, score, streak: 0,
    tries: TRIES[level], over: "", detail: "Turn over a stamp.", clear: false };
}
export type State = ReturnType<typeof fresh>;
type Update = (next: State, input?: boolean) => void;

function flip(state: State, index: number): State {
  if (state.opened.length === 2 || state.paired.includes(index) || state.opened.includes(index)) return state;
  const newStamp = !state.seen.includes(index);
  const revealed = { ...state, seen: newStamp ? [...state.seen, index] : state.seen, score: state.score + Number(newStamp) };
  const first = state.opened[0];
  if (first === undefined) return { ...revealed, opened: [index], detail: newStamp ? "New stamp +1. Find its match." : "Find the matching stamp." };
  const tries = state.tries - 1;
  if (state.cards[first] !== state.cards[index]) return { ...revealed, tries, streak: 0, opened: [first, index],
    detail: "Different stamps. Remember their places." };
  const paired = [...state.paired, first, index];
  const clear = paired.length === state.cards.length;
  const streak = state.streak + 1;
  const points = 15 + Math.min(3, streak - 1) * 5;
  const score = revealed.score + points + (clear ? tries : 0);
  return { ...revealed, tries, paired, score, clear, streak, opened: [],
    over: clear && state.level === 2 ? "All three stamp sets filed." : !clear && tries === 0 ? "The loans desk has closed." : "",
    detail: clear ? "Set filed. Keep going!" : "Matched +" + points + (streak > 1 ? " · streak ×" + streak : "") };
}

export function Board({ state, update }: { state: State; update: Update; level?: number }) {
  useEffect(() => {
    if (state.opened.length !== 2) return;
    const timer = setTimeout(() => update({ ...state, opened: [],
      detail: "Try another pair.", over: state.tries ? "" : "The loans desk has closed." }, false), 660);
    return () => clearTimeout(timer);
  }, [state, update]);

  useEffect(() => {
    if (state.paired.length) { sound.thud(); buzz([14, 30, 10]); }
  }, [state.paired.length]);
  useEffect(() => {
    if (state.opened.length === 2) { sound.error(); buzz(30); }
  }, [state.opened.length]);
  useEffect(() => {
    if (state.clear) sound.win();
  }, [state.clear]);

  const total = TRIES[state.level];
  return <div className="desk board-shell" data-game-area>
    <svg width="0" height="0" aria-hidden className="defs"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" /></filter></svg>
    <div className="desk-head">
      <h2>{SUBJECT} · Set {state.level + 1} of 3</h2>
      {state.streak > 1 && <b className="streak" key={state.streak}>Streak ×{state.streak}</b>}
    </div>
    <div className="tries" role="img" aria-label={state.tries + " tries left"}>
      {Array.from({ length: total }, (_, i) => <i key={i} data-on={i < state.tries} />)}
    </div>
    <p className="board-info" aria-live="polite">{state.detail} · {state.tries} tries left</p>
    <div className="stamp-grid" aria-label="Stamp cards">
      {state.cards.map((card, index) => {
        const matched = state.paired.includes(index);
        const shown = matched || state.opened.includes(index);
        const kind = stamps.indexOf(card);
        return <button key={index} type="button" className="card" data-match={matched} data-show={shown}
          style={{ ["--ink-c" as string]: INKS[kind % INKS.length], ["--tilt" as string]: (-9 + ((kind * 7 + index) % 5) * 4) + "deg" }}
          aria-label={shown ? "Card " + (index + 1) + ", " + card + (matched ? ", matched" : "") : "Turn card " + (index + 1)}
          disabled={shown || state.opened.length === 2} onClick={() => update(flip(state, index))}>
          <span className="flip" aria-hidden>
            <span className="face back"><span className="crest">✦</span></span>
            <span className="face front"><span className="no">No. {String(index + 1).padStart(2, "0")}</span><span className="stamp" style={{ filter: "url(#rough)" }}>{card}</span>{matched && <span className="filed">FILED</span>}</span>
          </span>
        </button>;
      })}
    </div>
    {state.clear && !state.over && <button type="button" className="board-action" onClick={() => update(fresh(state.level + 1, state.score))}>Next set</button>}
  </div>;
}
