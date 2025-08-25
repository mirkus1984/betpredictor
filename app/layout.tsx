// app/layout.tsx
export const metadata = {
  title: "BetPredictor",
  description: "Pronostici Calcio, Tennis, Basket",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
