"use client";

// Last-resort safety net. If any client error escapes (e.g. a browser with
// storage/JS APIs blocked), the guest sees a calm branded fallback with a retry
// and the venue's real phone — never a bare white "Application error" screen.
// Fully self-contained inline styles (a global error may replace the
// stylesheet-bearing layout, so we rely on nothing external).
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F3E4C6",
          color: "#2E1D12",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 460 }}>
          <div style={{ fontSize: 26, marginBottom: 8, fontWeight: 700 }}>
            Les Terrasses Du Beldi
          </div>
          <p style={{ lineHeight: 1.6, opacity: 0.85 }}>
            Une erreur est survenue. / Something went wrong.
          </p>
          <p style={{ lineHeight: 1.6, opacity: 0.85 }}>
            Appelez-nous / call us:{" "}
            <a href="tel:+212661142120" style={{ color: "#B14A2A", fontWeight: 600 }}>
              +212 6 61 14 21 20
            </a>
          </p>
          <button
            onClick={() => reset()}
            style={{
              marginTop: 16,
              padding: "10px 22px",
              borderRadius: 999,
              border: "none",
              background: "#B14A2A",
              color: "#F3E4C6",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Réessayer / Retry
          </button>
        </div>
      </body>
    </html>
  );
}
