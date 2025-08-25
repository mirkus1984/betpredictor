// app/football/[compId]/page.tsx
type Event = {
  idEvent: string;
  idLeague: string;
  strLeague: string;
  strSeason: string;
  dateEvent: string;
  strTime: string;
  strHomeTeam: string;
  strAwayTeam: string;
  intRound: number;
  homeBadge: string | null;
  awayBadge: string | null;
};

type DebugEntry = {
  at: string;
  op: string;
  url?: string;
  error?: string;
};

function absoluteUrl(base: string | undefined, path: string) {
  const b = (base ?? "").replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
}

export default async function FootballCompPage({
  params,
}: {
  params: { compId: string };
}) {
  const compId = params.compId;
  const base = process.env.NEXT_PUBLIC_FRONT_BASE || "http://localhost:3000";
  const url = absoluteUrl(base, `/api/events?compId=${encodeURIComponent(compId)}&debug=1`);
  const res = await fetch(url, { cache: "no-store" });
  const data = (await res.json()) as { events: Event[]; _debug?: DebugEntry[] };
  const events = data.events ?? [];

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>⚽ {compId}</h1>
      {!events.length ? (
        <p>Nessun evento trovato.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {events.map((e) => (
            <li key={e.idEvent} style={{ marginBottom: 10 }}>
              <strong>{e.strHomeTeam}</strong> vs <strong>{e.strAwayTeam}</strong>{" "}
              — {e.dateEvent} {e.strTime} — Round {e.intRound}
            </li>
          ))}
        </ul>
      )}

      {data._debug && (
        <details style={{ marginTop: 16 }}>
          <summary>_debug</summary>
          <pre>{JSON.stringify(data._debug, null, 2)}</pre>
        </details>
      )}
    </main>
  );
}
