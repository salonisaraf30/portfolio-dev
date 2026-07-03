"use client";
import React from "react";
import { Brain, Code2, BarChart2 } from "lucide-react";
import { domainFocus } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ElementType<any>> = {
  Brain,
  Code2,
  BarChart2,
};

export default function DomainFocus() {
  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960, margin: "0 auto" }}>
      <SectionLabel>Expertise</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 40,
        }}
      >
        Three domains, one engineer
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {domainFocus.map((domain) => {
          const Icon = iconMap[domain.icon];
          return (
            <div
              key={domain.title}
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "28px 24px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 32px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 11,
                  background: "var(--accent-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                  marginBottom: 16,
                }}
              >
                {Icon && <Icon size={20} />}
              </div>

              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: 10,
                }}
              >
                {domain.title}
              </h3>

              <p
                style={{
                  fontSize: 14,
                  color: "var(--text-soft)",
                  lineHeight: 1.6,
                  marginBottom: 18,
                }}
              >
                {domain.description}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {domain.proofs.map((proof) => (
                  <div
                    key={proof}
                    style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                  >
                    <span style={{ color: "var(--accent)", fontSize: 14, marginTop: 1 }}>→</span>
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{proof}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
