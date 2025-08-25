// app/api/events/route.ts
import { NextResponse } from "next/server";

type TEvent = {
  idEvent: string;
  idLeague?: string;
  strLeague?: string;
  strSeason?: string;
  dateEvent?: string;       // YYYY-MM-DD
  strTime?: string;         // HH:MM:SS
  strTimestamp?: string;    // ISO se presente
  intRound?: string | number;
  idHomeTeam?: string;
  idAwayTeam?: string;
  strHomeTeam?: string;
  strAwayTeam?: string;
};

type DebugEntry = {
  at: string;
  op: string;
  url?: string;
  error?: string;
};

function parseLeaguesEnv(raw?: string) {
  return (raw || "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((pair) => {
      const [compId, idLeague] = pair.split(":");
      return { compId, idLeague };
    });
}

function leagueIdFromCompId(compId: string) {
  return parseLeaguesEnv(process.env.THESPORTSDB_LEAGUES).find((l) => l.compId === compId)?.idLeague;
}

function sortByKickoff(events: TEvent[]) {
  const toMs = (e: TEvent) => {
    if (e.strTimestamp) {
      const t = Date.parse(e.strTimestamp);
      if (!Number.isNaN(t)) return t;
    }
    const d = e.dateEvent || "";
    const t = (e.strTime || "00:00:00").slice(0, 8);
    const ms = Date.parse(`${d}T${t}Z`);
    return Number.isNaN(ms) ? 0 : ms;
  };
  return [...events].sort((a, b) => toMs(a) - toMs(b));
}

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 0 } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return (await res.json()) as T;
}

function errMsg(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const compId = searchParams.get("compId") || "";
  const season = searchParams.get("season") || process.env.THESPORTSDB_SEASON || "2025-2026";
  const debugWanted = searchParams.get("debug") === "1" || searchParams.get("_debug") === "1";

  const _debug: DebugEntry[] = [];

  if (!compId) {
    return NextResponse.json(
      { events: [], _debug: [{ at: new Date().toISOString(), op: "input:error", error: "Missing compId" }] },
      { status: 200 }
    );
  }

  const idLeague = leagueIdFromCompId(compId);
  if (!idLeague) {
    return NextResponse.json(
      { events: [], _debug: [{ at: new Date().toISOString(), op: "input:error", error: `Unknown compId '${compId}'` }] },
      { status: 200 }
    );
  }

  const base = (process.env.THESPORTSDB_BASE || "https://www.thesportsdb.com/api/v1/json").replace(/\/$/, "");
  const key = process.env.THESPORTSDB_API_KEY || "1";

  async function tryEventsSeason(): Promise<TEvent[]> {
    const url = `${base}/${key}/eventsseason.php?id=${idLeague}&s=${encodeURIComponent(season)}`;
    _debug.push({ at: new Date().toISOString(), op: "tsdb:eventsseason", url });
    const json = await fetchJSON<{ events?: TEvent[] | null }>(url);
    return json.events ?? [];
  }
  async function tryNextLeague(): Promise<TEvent[]> {
    const url = `${base}/${key}/eventsnextleague.php?id=${idLeague}`;
    _debug.push({ at: new Date().toISOString(), op: "tsdb:eventsnextleague", url });
    const json = await fetchJSON<{ events?: TEvent[] | null }>(url);
    return json.events ?? [];
  }
  async function tryPastLeague(): Promise<TEvent[]> {
    const url = `${base}/${key}/eventspastleague.php?id=${idLeague}`;
    _debug.push({ at: new Date().toISOString(), op: "tsdb:eventspastleague", url });
    const json = await fetchJSON<{ events?: TEvent[] | null }>(url);
    return json.events ?? [];
  }

  let events: TEvent[] = [];
  try {
    events = await tryEventsSeason();
  } catch (e: unknown) {
    _debug.push({ at: new Date().toISOString(), op: "eventsseason:error", error: errMsg(e) });
  }
  if (!events.length) {
    try {
      events = await tryNextLeague();
    } catch (e: unknown) {
      _debug.push({ at: new Date().toISOString(), op: "eventsnextleague:error", error: errMsg(e) });
    }
  }
  if (!events.length) {
    try {
      events = await tryPastLeague();
    } catch (e: unknown) {
      _debug.push({ at: new Date().toISOString(), op: "eventspastleague:error", error: errMsg(e) });
    }
  }

  if (!events.length) {
    events = [
      {
        idEvent: `mock-${idLeague}-${season}-1`,
        idLeague,
        strLeague: "Mock League",
        strSeason: season,
        dateEvent: "2025-08-30",
        strTime: "18:00:00",
        strHomeTeam: "Team A",
        strAwayTeam: "Team B",
        intRound: 1,
      },
    ];
    _debug.push({ at: new Date().toISOString(), op: "events:fallback:mock" });
  }

  events = sortByKickoff(events);

  return NextResponse.json(
    { events, _debug: debugWanted ? _debug : undefined },
    { status: 200 }
  );
}
