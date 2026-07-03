"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ padding: "calc(var(--nav-height) + 80px) 40px", textAlign: "center", color: "var(--text)" }}>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 16 }}>
        Something went wrong.
      </p>
      <button
        onClick={reset}
        style={{
          fontSize: 13,
          fontWeight: 600,
          padding: "8px 18px",
          background: "var(--accent)",
          border: "none",
          borderRadius: 8,
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Retry
      </button>
    </div>
  );
}
