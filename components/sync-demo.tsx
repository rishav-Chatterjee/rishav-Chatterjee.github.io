"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

type Side = "a" | "b";
type Point = [number, number];
type Stroke = { id: number; author: Side; points: Point[] };
type Board = { strokes: Stroke[]; cursor: Point | null };
type SyncEvent =
  | { type: "start"; id: number; at: Point }
  | { type: "move"; id: number | null; at: Point }
  | { type: "leave" };

const W = 480;
const H = 236;
const LAG_MS = 90; // Simulated network delay between the two boards.
const MAX_STROKES = 30;
const INK: Record<Side, string> = { a: "#f0502c", b: "#2342d9" };
const NAME: Record<Side, string> = { a: "Alex", b: "Sam" };

const START: Record<Side, Board> = {
  a: { strokes: [], cursor: [398, 178] },
  b: { strokes: [], cursor: [92, 196] },
};

function apply(board: Board, author: Side, event: SyncEvent, remote: boolean): Board {
  // A board only shows the *other* person's cursor.
  const cursor = !remote ? board.cursor : event.type === "leave" ? null : event.at;
  if (event.type === "start") {
    const stroke = { id: event.id, author, points: [event.at] };
    return { cursor, strokes: [...board.strokes, stroke].slice(-MAX_STROKES) };
  }
  if (event.type === "move" && event.id !== null) {
    return {
      cursor,
      strokes: board.strokes.map((s) =>
        s.id === event.id ? { ...s, points: [...s.points, event.at] } : s,
      ),
    };
  }
  return { ...board, cursor };
}

const toPath = (points: Point[]) =>
  points.length === 1
    ? `M${points[0]}h.1`
    : "M" + points.map((p) => p.join(" ")).join("L");

/** Two whiteboards that mirror each other, like the tools in the portfolio. */
export function SyncDemo() {
  const [boards, setBoards] = useState(START);
  const drawing = useRef<number | null>(null);
  const nextId = useRef(1);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const send = (from: Side, event: SyncEvent) => {
    const to: Side = from === "a" ? "b" : "a";
    setBoards((b) => ({ ...b, [from]: apply(b[from], from, event, false) }));
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setBoards((b) => ({ ...b, [to]: apply(b[to], from, event, true) }));
    }, LAG_MS);
    timers.current.add(timer);
  };

  const locate = (e: PointerEvent<SVGSVGElement>): Point => {
    const r = e.currentTarget.getBoundingClientRect();
    return [
      Math.round(((e.clientX - r.left) / r.width) * W),
      Math.round(((e.clientY - r.top) / r.height) * H),
    ];
  };

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
    drawing.current = null;
    setBoards(START);
  };

  const hasStrokes = boards.a.strokes.length > 0 || boards.b.strokes.length > 0;

  return (
    <div className="no-print">
      {(["a", "b"] as const).map((side) => {
        const other: Side = side === "a" ? "b" : "a";
        const { strokes, cursor } = boards[side];
        const stop = () => {
          drawing.current = null;
        };
        return (
          <div
            key={side}
            className={`overflow-hidden rounded-xl bg-white text-[#14182b] shadow-[0_18px_40px_-12px_rgb(8_16_70/0.55)] ${
              side === "a" ? "mr-[7%]" : "ml-[7%] mt-4"
            }`}
          >
            <div className="flex items-center gap-2 border-b border-[#d9deee] px-4 py-2 text-sm font-semibold">
              <span className="size-2.5 rounded-full" style={{ background: INK[side] }} />
              {NAME[side]}&rsquo;s screen
            </div>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`${NAME[side]}'s whiteboard. Strokes drawn here appear on ${NAME[other]}'s whiteboard.`}
              className="block w-full cursor-crosshair touch-pan-y select-none"
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                drawing.current = nextId.current++;
                send(side, { type: "start", id: drawing.current, at: locate(e) });
              }}
              onPointerMove={(e) =>
                send(side, { type: "move", id: drawing.current, at: locate(e) })
              }
              onPointerUp={stop}
              onPointerCancel={stop}
              onPointerLeave={() => {
                stop();
                send(side, { type: "leave" });
              }}
            >
              <Sketch id={side} />
              {strokes.map((s) => (
                <path
                  key={s.id}
                  d={toPath(s.points)}
                  fill="none"
                  stroke={INK[s.author]}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {cursor && (
                <g transform={`translate(${cursor})`} pointerEvents="none">
                  <path d="M0 0l5 19 4.5-7.5 8.5-2z" fill={INK[other]} stroke="#fff" strokeWidth="1.5" />
                  <rect x="13" y="17" width="44" height="21" rx="5" fill={INK[other]} />
                  <text x="35" y="32" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">
                    {NAME[other]}
                  </text>
                </g>
              )}
            </svg>
          </div>
        );
      })}
      <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-[0.9375rem] text-white/90">
        <p>Draw on either screen. The sync is simulated in your browser.</p>
        {hasStrokes && (
          <button
            type="button"
            onClick={clear}
            className="shrink-0 rounded-lg px-3 py-2.5 font-semibold underline underline-offset-4 hover:bg-white/15"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

/** The hand-drawn diagram both boards start with. */
function Sketch({ id }: { id: string }) {
  return (
    <g
      fill="none"
      stroke="#14182b"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="font-hand"
    >
      <defs>
        <pattern id={`dots-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1" fill="#d3d9ec" stroke="none" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#dots-${id})`} stroke="none" />
      <path d="M26 53c30-3 70-2 98-1 3 18 2 38 1 55-32 3-68 2-99 1-2-18-2-37 0-55z" fill="#ffe4dc" />
      <path d="M187 46c34-3 72-2 106 0 3 22 3 46 0 69-35 3-70 2-106 0-3-23-3-46 0-69z" fill="#ffd95a" />
      <path d="M356 52c31-2 67-2 98 0 3 18 2 38 0 56-32 2-66 2-98 0-3-19-3-37 0-56z" fill="#dfe5ff" />
      <path d="M133 71c15-4 30-4 45-1m-9-7 9 7-10 6M178 91c-15 4-30 4-45 1m10-7-10 7 9 7M302 71c15-4 30-4 45-1m-9-7 9 7-10 6M347 91c-15 4-30 4-45 1m10-7-10 7 9 7" />
      <path d="M190 172c20-18 28 16 46 0s26 14 52-5" stroke={INK.a} strokeWidth="4" />
      <g fill="#14182b" stroke="none" fontSize="17" fontWeight="500" textAnchor="middle">
        <text x="75" y="86">Browser</text>
        <text x="240" y="76">WebSocket</text>
        <text x="240" y="98">server</text>
        <text x="405" y="86">Browser</text>
        <text x="240" y="212" fontSize="16">try drawing here</text>
      </g>
    </g>
  );
}
