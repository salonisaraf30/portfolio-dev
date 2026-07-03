import React from "react";
import { Brain, Code2, BarChart2, Cloud, Wrench } from "lucide-react";
import { skills } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import Tag from "@/components/ui/Tag";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ElementType<any>> = {
  Brain,
  Code2,
  BarChart2,
  Cloud,
  Wrench,
};

export default function Skills() {
  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960, margin: "0 auto" }}>
      <SectionLabel>Skills</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 40,
        }}
      >
        Technical stack
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 20,
        }}
      >
        {skills.map((cat) => {
          const Icon = iconMap[cat.icon];
          return (
            <div
              key={cat.category}
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "24px 22px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: "var(--accent-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                  }}
                >
                  {Icon && <Icon size={16} />}
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>
                  {cat.category}
                </h3>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {cat.items.map((item) => (
                  <Tag key={item} label={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
