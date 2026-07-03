import { education } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Education() {
  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960, margin: "0 auto" }}>
      <SectionLabel>Education</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 40,
        }}
      >
        Academic background
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        {education.map((edu) => (
          <div
            key={edu.school}
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "28px 24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>
                {edu.school}
              </h3>
              <span
                style={{
                  fontFamily: "'SF Mono','Fira Code','JetBrains Mono',monospace",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  whiteSpace: "nowrap",
                }}
              >
                {edu.period}
              </span>
            </div>

            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)", marginBottom: 6 }}>
              {edu.degree}
            </p>

            <p style={{ fontSize: 13, color: "var(--text-soft)", marginBottom: 14 }}>
              GPA: <strong style={{ color: "var(--text)" }}>{edu.gpa}</strong>
            </p>

            <div
              style={{
                fontSize: 12,
                color: "var(--text-muted)",
                padding: "10px 14px",
                background: "var(--accent-lighter)",
                borderRadius: 8,
                lineHeight: 1.5,
              }}
            >
              <span style={{ fontWeight: 600, color: "var(--text-soft)" }}>Coursework: </span>
              {edu.coursework}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
