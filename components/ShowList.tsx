"use client";
import { useState } from "react";
import type { Entry } from "@/lib/gigtools";

const tabs = [
  ["show", "Shows"],
  ["class", "Classes"],
] as const;

export function ShowList({ entries }: { entries: Entry[] }) {
  const [kind, setKind] = useState<Entry["kind"]>("show");
  const rows = entries.filter((e) => e.kind === kind);
  return (
    <>
      <div className="head">
        <h2>See Brian live</h2>
        <div className="tabs">
          {tabs.map(([k, label]) => (
            <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul id="list" aria-live="polite">
        {rows.map((e) => (
          <li key={e.key}>
            <time dateTime={e.startsAt}>{e.date}</time>
            <div>
              <h3>{e.title}</h3>
              {[e.where, e.times].filter(Boolean).join(", ")}
            </div>
            {e.link ? (
              <a href={e.link.href} aria-label={`${e.link.label} for ${e.title}, ${e.date}`}>
                {e.link.label}
              </a>
            ) : (
              <span>{e.soldOut ? "Sold out" : ""}</span>
            )}
          </li>
        ))}
        {rows.length === 0 && <li>New dates are on the way.</li>}
      </ul>
    </>
  );
}
