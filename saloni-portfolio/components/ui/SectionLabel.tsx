export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "var(--accent)",
      marginBottom: 8,
      opacity: 0.8,
    }}>
      {children}
    </p>
  );
}
