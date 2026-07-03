import { MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import Tag from "@/components/ui/Tag";
import PipelineFlow from "./PipelineFlow";

export default function Experience() {
  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960, margin: "0 auto" }}>
      <SectionLabel>Experience</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 40,
        }}
      >
        Work experience
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {experience.map((job) => (
          <div
            key={job.company}
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "28px 28px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 4,
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: "var(--text)" }}>
                  {job.company}
                </h3>
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)", marginTop: 2 }}>
                  {job.role}
                </p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 1 }}>
                  {job.subtitle}
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <p
                  style={{
                    fontFamily: "'SF Mono','Fira Code','JetBrains Mono',monospace",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--text-muted)",
                  }}
                >
                  {job.period}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    justifyContent: "flex-end",
                    marginTop: 4,
                  }}
                >
                  <MapPin size={11} color="var(--text-muted)" />
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{job.location}</span>
                </div>
              </div>
            </div>

            <p
              style={{
                fontSize: 14,
                fontStyle: "italic",
                color: "var(--text-soft)",
                margin: "14px 0",
                paddingLeft: 14,
                borderLeft: "3px solid var(--accent-light)",
              }}
            >
              {job.focus}
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "flex", flexDirection: "column", gap: 7 }}>
              {job.highlights.map((h) => (
                <li key={h} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ color: "var(--accent)", fontSize: 14, marginTop: 1 }}>·</span>
                  <span style={{ fontSize: 14, color: "var(--text-soft)", lineHeight: 1.5 }}>{h}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: job.pipeline ? 18 : 0 }}>
              {job.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>

            {job.pipeline && (
              <>
                <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 10 }}>
                  Agent pipeline
                </p>
                <PipelineFlow nodes={job.pipeline} />
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
