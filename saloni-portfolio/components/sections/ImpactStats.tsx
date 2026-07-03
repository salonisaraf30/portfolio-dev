"use client";
import React from "react";
import { Zap, Target, Cpu, Activity, Layers } from "lucide-react";
import { impactStats } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ElementType<any>> = {
  Zap,
  Target,
  Cpu,
  Activity,
  Layers,
};

export default function ImpactStats() {
  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960, margin: "0 auto" }}>
      <SectionLabel>Impact</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 32,
        }}
      >
        Numbers that matter
      </h2>

      <div
        style={{
          background: "var(--card-bg)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: "18px 8px",
          display: "flex",
          alignItems: "stretch",
          overflowX: "auto",
        }}
      >
        {impactStats.map((stat, i) => {
          const Icon = iconMap[stat.icon];
          return (
            <React.Fragment key={stat.label}>
              <div
                style={{
                  flex: "1 1 0",
                  minWidth: 128,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "4px 16px",
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 7,
                    background: "var(--accent-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                    flexShrink: 0,
                  }}
                >
                  {Icon && <Icon size={13} />}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "var(--accent)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontSize: 11,
                      color: "var(--text-muted)",
                      lineHeight: 1.3,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              </div>
              {i < impactStats.length - 1 && (
                <div style={{ width: 1, background: "var(--border-light)", flexShrink: 0 }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
