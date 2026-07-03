export default function Tag({ label, accentColor }: { label: string; accentColor?: string }) {
  return (
    <span style={{
      display: "inline-block",
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      fontWeight: 400,
      padding: "2px 8px",
      borderRadius: 4,
      background: accentColor ? `${accentColor}18` : "var(--card-bg-2)",
      color: accentColor || "var(--text-soft)",
      border: `1px solid ${accentColor ? `${accentColor}28` : "var(--border)"}`,
      whiteSpace: "nowrap",
      letterSpacing: "0.01em",
    }}>
      {label}
    </span>
  );
}
