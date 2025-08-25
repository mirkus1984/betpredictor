// app/page.tsx
import Link from "next/link";

export default function Home() {
  const cardStyle: React.CSSProperties = {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
    width: 280,
    textDecoration: "none",
    color: "inherit",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  };
  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 16,
  };

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>BetPredictor</h1>
      <p style={{ marginBottom: 24, color: "#555" }}>
        Scegli uno sport per vedere i pronostici basati su metodi statistici dedicati.
      </p>

      <div style={gridStyle}>
        <Link href="/football" style={cardStyle}>
          <h2>⚽ Pronostici Calcio</h2>
          <p>Modello: Poisson + forza attacco/difesa, 1X2 / O/U / BTTS.</p>
        </Link>

        <Link href="/tennis" style={cardStyle}>
          <h2>🎾 Pronostici Tennis</h2>
          <p>Modello: Elo per superficie + forma recente.</p>
        </Link>

        <Link href="/basket" style={cardStyle}>
          <h2>🏀 Pronostici Basket</h2>
          <p>Modello: Off/Def Rating + pace, spread e totale punti.</p>
        </Link>
      </div>

      <section style={{ marginTop: 32 }}>
        <h3>📚 Storico & Archivio</h3>
        <p style={{ color: "#555" }}>
          Potrai consultare stagioni passate (es. Serie A 2023–24, ATP 2024) e performance dei modelli.
        </p>
      </section>
    </main>
  );
}
