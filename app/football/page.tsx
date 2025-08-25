// app/football/page.tsx
import Link from "next/link";

type League = { compId: string; idLeague: string };

function parseLeaguesEnv(raw?: string): League[] {
  return (raw ?? "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean)
    .map(pair => {
      const [compId, idLeague] = pair.split(":");
      return { compId, idLeague };
    });
}

export default function FootballPage() {
  const leagues = parseLeaguesEnv(process.env.THESPORTSDB_LEAGUES);

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>⚽ Pronostici Calcio</h1>
      <p style={{ color: "#555", marginBottom: 16 }}>
        Scegli una competizione.
      </p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {leagues.map(l => (
          <li key={l.compId} style={{ marginBottom: 10 }}>
            <Link href={`/football/${l.compId}`} style={{ textDecoration: "none" }}>
              <strong>{l.compId}</strong> <span style={{ color: "#666" }}>— idLeague: {l.idLeague}</span>
            </Link>
          </li>
        ))}
      </ul>

      {!leagues.length && <p>Nessuna lega configurata. Controlla THESPORTSDB_LEAGUES in .env.local</p>}
    </main>
  );
}
