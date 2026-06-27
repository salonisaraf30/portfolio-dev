export default function Tag({ label, accentColor }: { label: string; accentColor?: string }) {
  return (
    <span style={{
      display: "inline-block",
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      fontWeight: 400,
      padding: "2px 8px",
      borderRadius: 4,
      background: accentColor ? `${accentColor}18` : "var(--ide-active-bg)",
      color: accentColor || "var(--syn-blue)",
      border: `1px solid ${accentColor ? `${accentColor}28` : "var(--ide-border)"}`,
      whiteSpace: "nowrap",
      letterSpacing: "0.01em",
    }}>
      {label}
    </span>
  );
}
