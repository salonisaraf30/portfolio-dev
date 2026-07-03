export default function NotFound() {
  return (
    <div style={{ padding: "calc(var(--nav-height) + 80px) 40px", textAlign: "center", color: "var(--text)" }}>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>
        404
      </p>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>Page not found</h1>
      <a href="/" style={{ color: "var(--accent)", fontSize: 14, fontWeight: 600 }}>← Back home</a>
    </div>
  );
}
