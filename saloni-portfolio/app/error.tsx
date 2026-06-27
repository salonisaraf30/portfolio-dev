"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ padding: "48px 40px", color: "var(--ide-text)" }}>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--syn-red, #FF7B72)", marginBottom: 16 }}>
        // Something went wrong
      </p>
      <button
        onClick={reset}
        style={{ fontFamily: "var(--font-mono)", fontSize: 12, padding: "6px 14px", background: "var(--ide-active-bg)", border: "1px solid var(--ide-border)", borderRadius: 4, color: "var(--ide-text)", cursor: "pointer" }}
      >
        retry
      </button>
    </div>
  );
}
