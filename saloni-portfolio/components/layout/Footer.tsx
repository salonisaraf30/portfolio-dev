export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-light)",
        padding: "24px 28px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
        © {new Date().getFullYear()} Saloni Saraf · Built with Next.js & Claude API
      </p>
    </footer>
  );
}
