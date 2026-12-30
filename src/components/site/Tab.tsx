"use client";

import Link from "next/link";
import { useState } from "react";
import type { Piece, StringName } from "./data";
import s from "./site.module.css";
import Title from "./Title";

type Note = { id: string; string: StringName; month: string; pieces: Piece[] };
type Bar = { years: number[]; weight: number };

const monthName = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function toNotes(pieces: Piece[]) {
  const notes = new Map<string, Note>();
  for (const piece of pieces) {
    const id = `${piece.string}-${piece.month}`;
    const note = notes.get(id) ?? {
      id,
      string: piece.string,
      month: piece.month,
      pieces: [],
    };
    note.pieces.push(piece);
    notes.set(id, note);
  }
  return [...notes.values()].sort((a, b) => a.month.localeCompare(b.month));
}

// One bar per year, wider when there is more in it. Runs of empty years
// collapse into a single rest, as they do in written music.
function toBars(notes: Note[]) {
  const years = notes.map((n) => Number(n.month.slice(0, 4)));
  const bars: Bar[] = [];
  for (let y = Math.min(...years); y <= Math.max(...years); y++) {
    const months = new Set(
      notes.filter((n) => n.month.startsWith(`${y}`)).map((n) => n.month),
    ).size;
    const last = bars.at(-1);
    if (months === 0 && last?.weight === 0) last.years.push(y);
    else bars.push({ years: [y], weight: months });
  }
  return bars;
}

const readable = (note: Note) => note.pieces.filter((p) => p.written).length;

function PieceLink({ piece }: { piece: Piece }) {
  return (
    <>
      <Link href={piece.href}><Title>{piece.title}</Title></Link>
      <span className={s.kind}>
        {piece.kind === "project"
          ? "Project on GitHub"
          : piece.written
            ? "Post"
            : "Not written yet"}
      </span>
    </>
  );
}

export default function Tab({
  pieces,
  strings,
}: {
  pieces: Piece[];
  strings: readonly StringName[];
}) {
  const notes = toNotes(pieces);
  const bars = toBars(notes);
  const [selectedId, setSelectedId] = useState("Models-2026-12");
  const selected = notes.find((n) => n.id === selectedId) ?? notes[0];

  return (
    <>
      <div className={s.tab}>
        <ul className={s.names} aria-hidden="true">
          {strings.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className={s.staff}>
          {strings.map((name, i) => (
            <span
              // A new key restarts the vibration each time a note is picked.
              key={name === selected.string ? `${name}-${selected.id}` : name}
              className={s.string}
              data-ringing={name === selected.string || undefined}
              style={{ "--row": i, "--gauge": `${1 + i * 0.5}px` } as React.CSSProperties}
            />
          ))}
          {bars.map((bar) => (
            <div
              key={bar.years[0]}
              className={s.bar}
              style={{ flexGrow: 1 + bar.weight }}
            >
              <span className={s.year}>
                {bar.years.length > 1
                  ? `${bar.years[0]}–${String(bar.years.at(-1)).slice(2)}`
                  : bar.years[0]}
              </span>
              {bar.weight === 0 && <span className={s.rest} aria-hidden="true" />}
              <div className={s.notes}>
                {notes
                  .filter((n) => bar.years.includes(Number(n.month.slice(0, 4))))
                  .map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      className={s.note}
                      aria-pressed={note.id === selected.id}
                      data-open={readable(note) === 0 || undefined}
                      aria-label={`${note.string}, ${monthName(note.month)}: ${note.pieces.map((p) => p.title).join(", ")}`}
                      onClick={() => setSelectedId(note.id)}
                      style={
                        {
                          "--row": strings.indexOf(note.string),
                          "--t": (Number(note.month.slice(5)) - 0.5) / 12,
                        } as React.CSSProperties
                      }
                    >
                      <span>{readable(note)}</span>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={s.picked} aria-live="polite">
        <h2>
          {selected.string}, {monthName(selected.month)}
        </h2>
        <ul>
          {selected.pieces.map((piece) => (
            <li key={piece.href}>
              <PieceLink piece={piece} />
            </li>
          ))}
        </ul>
      </div>
      <p className={s.key}>
        Each number is how many things there are to read from that month.
        {pieces.some((piece) => !piece.written) &&
          " A 0 is an open string: a post with a title and nothing written yet."}
      </p>
    </>
  );
}
