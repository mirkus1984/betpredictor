// app/basket/page.tsx
import Link from "next/link";

export default function BasketPage() {
  const leagues = [
    { slug: "nba", name: "NBA" },
    { slug: "euroleague", name: "EuroLeague" },
  ];

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>🏀 Pronostici Basket</h1>
      <p style={{ color: "#555", marginBottom: 16 }}>
        Modello: Offensive/Defensive Rating + Pace. Seleziona una lega.
      </p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {leagues.map((l) => (
          <li key={l.slug} style={{ marginBottom: 10 }}>
            <Link href={`/basket/${l.slug}`} style={{ textDecoration: "none" }}>
              <strong>{l.name}</strong> <span style={{ color: "#666" }}>— {l.slug}</span>
            </Link>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: 24, color: "#666" }}>
        Qui aggiungeremo filtri per stagione (es. 2024–25) e mercato (spread/total).
      </p>
    </main>
  );
}
