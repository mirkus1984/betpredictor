// app/page.tsx
import Link from "next/link";

const cardStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: 16,
  width: 280,
  textDecoration: "none",
  color: "inherit",
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
} as const;

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: 16,
} as const;

export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>BetPredictor</h1>
      <p style={{ marginBottom: 24, color: "#555" }}>
        Scegli uno sport per vedere i pronostici basati su metodi statistici dedicati.
      </p>

      <div style={gridStyle}>
        <Link href="/football" style={cardStyle}>
          <h2>⚽ Pronostici Calcio</h2>
          <p>Modello: Poisson + forza attacco/difesa.</p>
        </Link>

        <Link href="/tennis" style={cardStyle}>
          <h2>🎾 Pronostici Tennis</h2>
          <p>Modello: Elo per superficie + forma.</p>
        </Link>

        <Link href="/basket" style={cardStyle}>
          <h2>🏀 Pronostici Basket</h2>
          <p>Modello: Off/Def Rating + pace.</p>
        </Link>
      </div>
    </main>
  );
}
