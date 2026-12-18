import { cacheLife, cacheTag } from "next/cache";
import { site } from "./site";

/** Cache tag on GigTools data; cleared by /api/gigtools-refresh */
export const GIGTOOLS_TAG = "gigtools";

// GIGTOOLS_ORIGIN overrides the host, for local testing against a saved copy of the feed
const BASE = `${process.env.GIGTOOLS_ORIGIN ?? site.gigtools.origin}/acts/${site.gigtools.slug}`;

type Show = {
  id: string;
  title: string;
  starts_at: string;
  ends_at: string;
  time_zone: string;
  venue: { name: string | null; street: string | null; city: string | null; state: string | null };
  is_private: boolean;
  is_sold_out: boolean;
  ticket_url: string | null;
  url: string;
};

/** One row on the page. Several sets of the same gig on one night share a row. */
export type Entry = {
  key: string;
  kind: "show" | "class";
  date: string;
  startsAt: string;
  title: string;
  where: string;
  times: string;
  isPrivate: boolean;
  soldOut: boolean;
  link: { href: string; label: string } | null;
  venue: Show["venue"];
};

const fmt = (s: Show, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: s.time_zone, ...o }).format(new Date(s.starts_at));

function toEntries(shows: Show[]): Entry[] {
  const groups: Show[][] = [];
  const day = (s: Show) => fmt(s, { dateStyle: "short" });
  for (const s of shows) {
    const last = groups.at(-1);
    if (last && last[0].id === s.id && day(last[0]) === day(s)) last.push(s);
    else groups.push([s]);
  }
  return groups.map((all) => {
    const s = all[0];
    const city = [s.venue.city, s.venue.state].filter(Boolean).join(", ");
    const place = s.is_private || s.venue.name === s.title ? null : s.venue.name;
    const sameYear = fmt(s, { year: "numeric" }) === fmt(shows[0], { year: "numeric" }) || new Date(s.starts_at).getTime() - new Date(shows[0].starts_at).getTime() < 300 * 864e5;
    return {
      key: `${s.id}-${s.starts_at}`,
      kind: /\bclass|showcase/i.test(s.title) ? "class" : "show",
      date: fmt(s, { month: "short", day: "numeric" }),
      startsAt: s.starts_at,
      title: s.is_private ? "Private event" : s.title,
      where: [place, city].filter(Boolean).join(", "),
      times: `${fmt(s, { weekday: "short" })}${sameYear ? "" : ` ${fmt(s, { year: "numeric" })}`}, ${all.map((x) => fmt(x, { hour: "numeric", minute: "2-digit" })).join(" and ")}`,
      isPrivate: s.is_private,
      soldOut: s.is_sold_out,
      link: s.is_private || s.is_sold_out ? null : s.ticket_url ? { href: s.ticket_url, label: "Tickets" } : { href: s.url, label: "Details" },
      // Entries reach the browser, so a private gig's venue must not be in them
      venue: s.is_private ? { name: null, street: null, city: s.venue.city, state: s.venue.state } : s.venue,
    };
  });
}

/**
 * Brian's public shows from GigTools, fetched on the server and cached about an hour.
 * Returns null if GigTools can't be reached; the page then shows the GigTools widget instead.
 */
export async function getShows(): Promise<Entry[] | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(GIGTOOLS_TAG);
  try {
    // The extra parameter skips GigTools' own short CDN copy, so a refresh gets the latest data
    const res = await fetch(`${BASE}/shows.json?limit=100&fresh=${Date.now()}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const d = (await res.json()) as { upcoming: Show[] };
    return toEntries(d.upcoming);
  } catch {
    return null;
  }
}
