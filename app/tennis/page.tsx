// app/tennis/page.tsx
import Link from "next/link";

export default function TennisPage() {
  const tours = [
    { slug: "atp", name: "ATP (Uomini)" },
    { slug: "wta", name: "WTA (Donne)" },
  ];

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>🎾 Pronostici Tennis</h1>
      <p style={{ color: "#555", marginBottom: 16 }}>
        Modello: Elo per superficie + forma recente. Seleziona un tour.
      </p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tours.map((t) => (
          <li key={t.slug} style={{ marginBottom: 10 }}>
            <Link href={`/tennis/${t.slug}`} style={{ textDecoration: "none" }}>
              <strong>{t.name}</strong> <span style={{ color: "#666" }}>— {t.slug}</span>
            </Link>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: 24, color: "#666" }}>
        Suggerimento: qui aggiungeremo filtri per anno (es. 2024), superficie e categoria.
      </p>
    </main>
  );
}
