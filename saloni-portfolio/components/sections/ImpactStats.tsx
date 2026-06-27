"use client";
import React from "react";
import { Zap, Target, Cpu, Activity, BarChart3, Layers } from "lucide-react";
import { impactStats } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ElementType<any>> = {
  Zap,
  Target,
  Cpu,
  Activity,
  BarChart3,
  Layers,
};

export default function ImpactStats() {
  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960 }}>
      <SectionLabel>Impact</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 40,
        }}
      >
        Numbers that matter
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 20,
        }}
      >
        {impactStats.map((stat) => {
          const Icon = iconMap[stat.icon];
          return (
            <div
              key={stat.label}
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                padding: "24px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 10,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 32px rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: "var(--accent-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                }}
              >
                {Icon && <Icon size={17} />}
              </div>
              <p
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: "var(--accent)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </p>
              <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.4 }}>
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
