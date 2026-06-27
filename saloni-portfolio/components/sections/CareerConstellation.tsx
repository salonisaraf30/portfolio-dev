"use client";
import { useEffect, useRef, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

type NodeType = "edu" | "exp" | "proj" | "skill";

interface Node {
  id: string;
  label: string;
  subtitle: string;
  xPct: number;
  yPct: number;
  type: NodeType;
  radius: number;
}

interface Edge {
  from: string;
  to: string;
}

interface Pulse {
  from: string;
  to: string;
  t: number; // 0..1 progress
}

const NODES: Node[] = [
  { id: "stevens", label: "Stevens", subtitle: "MS CS, AI", xPct: 38, yPct: 15, type: "edu", radius: 22 },
  { id: "kjsce", label: "KJSCE", subtitle: "BTech IT, AI Honors", xPct: 62, yPct: 15, type: "edu", radius: 20 },
  { id: "panasonic", label: "Panasonic", subtitle: "SWE Intern", xPct: 18, yPct: 45, type: "exp", radius: 24 },
  { id: "baoiam", label: "Baoiam", subtitle: "Web Dev Intern", xPct: 15, yPct: 72, type: "exp", radius: 16 },
  { id: "competitor", label: "CompetitorPulse", subtitle: "Multi-Agent AI", xPct: 72, yPct: 38, type: "proj", radius: 22 },
  { id: "nmt", label: "NMT", subtitle: "Transformer NLP", xPct: 85, yPct: 55, type: "proj", radius: 18 },
  { id: "kanban", label: "Kanban", subtitle: "Voice + GenAI", xPct: 78, yPct: 72, type: "proj", radius: 17 },
  { id: "arrhythmia", label: "Arrhythmia", subtitle: "LSTM / ECG", xPct: 60, yPct: 82, type: "proj", radius: 17 },
  { id: "aiml", label: "AI/ML", subtitle: "Core focus", xPct: 50, yPct: 48, type: "skill", radius: 28 },
  { id: "swe", label: "Full-Stack", subtitle: "React, Django, C#", xPct: 35, yPct: 60, type: "skill", radius: 20 },
  { id: "data", label: "Data", subtitle: "Power BI, SQL", xPct: 52, yPct: 68, type: "skill", radius: 18 },
];

const EDGES: Edge[] = [
  { from: "stevens", to: "aiml" }, { from: "kjsce", to: "aiml" },
  { from: "stevens", to: "competitor" }, { from: "stevens", to: "nmt" },
  { from: "kjsce", to: "arrhythmia" }, { from: "kjsce", to: "swe" },
  { from: "panasonic", to: "swe" }, { from: "panasonic", to: "data" },
  { from: "panasonic", to: "aiml" }, { from: "baoiam", to: "swe" },
  { from: "competitor", to: "aiml" }, { from: "nmt", to: "aiml" },
  { from: "kanban", to: "aiml" }, { from: "kanban", to: "swe" },
  { from: "arrhythmia", to: "aiml" }, { from: "arrhythmia", to: "data" },
  { from: "aiml", to: "swe" }, { from: "aiml", to: "data" },
  { from: "swe", to: "data" },
];

function getNodeColors(type: NodeType, dark: boolean) {
  const map: Record<NodeType, [string, string]> = {
    edu: ["#7C4DFF", "#9B7AFF"],
    exp: ["#D4507A", "#E8708F"],
    proj: ["#D85A30", "#E87850"],
    skill: ["#1D9E75", "#5DCAA5"],
  };
  return dark ? map[type][1] : map[type][0];
}

export default function CareerConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dark = true;
  const [hovered, setHovered] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ label: string; subtitle: string; connected: string[] } | null>(null);
  const pulsesRef = useRef<Pulse[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    let W = 0, H = 0;

    function resize() {
      if (!canvas || !container) return;
      W = container.clientWidth;
      H = container.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    function nodePos(n: Node) {
      return { x: (n.xPct / 100) * W, y: (n.yPct / 100) * H };
    }

    function getActiveEdges(hovId: string | null): Set<string> {
      const s = new Set<string>();
      if (!hovId) return s;
      EDGES.forEach((e) => {
        if (e.from === hovId || e.to === hovId) s.add(`${e.from}-${e.to}`);
      });
      return s;
    }

    function draw(time: number) {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      const bg = dark ? "#1A1618" : "#FAF8F9";
      const borderCol = dark ? "#3E3338" : "#E8DDE2";
      const accent = dark ? "#E8708F" : "#D4507A";
      const activeEdges = getActiveEdges(hovered);

      // Draw edges
      EDGES.forEach((e) => {
        const a = NODES.find((n) => n.id === e.from)!;
        const b = NODES.find((n) => n.id === e.to)!;
        const pa = nodePos(a), pb = nodePos(b);
        const active = activeEdges.has(`${e.from}-${e.to}`);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        if (active) {
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = borderCol;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Animate pulses
      const newPulses: Pulse[] = [];
      pulsesRef.current.forEach((p) => {
        const a = NODES.find((n) => n.id === p.from)!;
        const b = NODES.find((n) => n.id === p.to)!;
        const pa = nodePos(a), pb = nodePos(b);
        const x = pa.x + (pb.x - pa.x) * p.t;
        const y = pa.y + (pb.y - pa.y) * p.t;
        const alpha = 1 - p.t;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `${accent}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`;
        ctx.fill();
        const next = p.t + 0.012;
        if (next < 1) newPulses.push({ ...p, t: next });
      });
      pulsesRef.current = newPulses;

      // Spawn new pulses for active edges
      if (hovered && Math.random() < 0.15) {
        activeEdges.forEach((key) => {
          const [from, to] = key.split("-");
          if (Math.random() < 0.3) {
            pulsesRef.current.push({ from, to, t: 0 });
          }
        });
      }

      // Draw nodes
      NODES.forEach((n) => {
        const { x, y } = nodePos(n);
        const isHov = n.id === hovered;
        const isConnected = hovered
          ? EDGES.some(
              (e) =>
                (e.from === hovered && e.to === n.id) ||
                (e.to === hovered && e.from === n.id)
            )
          : false;

        const color = getNodeColors(n.type, dark);
        const r = isHov ? n.radius + 4 : n.radius;

        // Glow
        if (isHov || isConnected) {
          const grad = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 2.5);
          grad.addColorStop(0, `${color}40`);
          grad.addColorStop(1, `${color}00`);
          ctx.beginPath();
          ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHov || isConnected ? color : `${color}60`;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isHov ? 2.5 : 1.5;
        ctx.stroke();

        // Label
        ctx.textAlign = "center";
        ctx.fillStyle = isHov ? color : dark ? "#B8A5AD" : "#6B5D63";
        ctx.font = `${isHov ? 600 : 500} 11px Inter, sans-serif`;
        ctx.fillText(n.label, x, y + r + 14);

        // Subtitle on hover
        if (isHov) {
          ctx.font = "10px Inter, sans-serif";
          ctx.fillStyle = dark ? "#8A7078" : "#9E8B92";
          ctx.fillText(n.subtitle, x, y + r + 26);
        }
      });

      ctx.restore();
      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, [dark, hovered]);

  function handleMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const W = container.clientWidth;
    const H = container.clientHeight;

    let found: string | null = null;
    for (const n of NODES) {
      const nx = (n.xPct / 100) * W;
      const ny = (n.yPct / 100) * H;
      const dist = Math.sqrt((mx - nx) ** 2 + (my - ny) ** 2);
      if (dist < n.radius + 8) {
        found = n.id;
        break;
      }
    }

    setHovered(found);
    if (found) {
      const node = NODES.find((n) => n.id === found)!;
      const connected = EDGES.filter(
        (e) => e.from === found || e.to === found
      ).map((e) => {
        const other = e.from === found ? e.to : e.from;
        return NODES.find((n) => n.id === other)!.label;
      });
      setTooltip({ label: node.label, subtitle: node.subtitle, connected });
      canvas.style.cursor = "pointer";
    } else {
      setTooltip(null);
      canvas.style.cursor = "default";
    }
  }

  const legendItems: { type: NodeType; label: string }[] = [
    { type: "edu", label: "Education" },
    { type: "exp", label: "Experience" },
    { type: "proj", label: "Projects" },
    { type: "skill", label: "Skill Cluster" },
  ];

  return (
    <section
      id="about-map"
      style={{ padding: "48px 40px 64px", maxWidth: 960 }}
    >
      <SectionLabel>Career Map</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 8,
        }}
      >
        Career Constellation
      </h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 28 }}>
        Hover over nodes to explore connections between education, experience, projects, and skills.
      </p>

      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: "100%",
          height: 420,
          background: "var(--card-bg)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: "block", width: "100%", height: "100%" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => { setHovered(null); setTooltip(null); }}
        />
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          style={{
            marginTop: 12,
            padding: "12px 16px",
            background: "var(--card-bg)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            fontSize: 13,
            color: "var(--text-soft)",
          }}
        >
          <strong style={{ color: "var(--text)" }}>{tooltip.label}</strong> — {tooltip.subtitle}
          <span style={{ marginLeft: 12, color: "var(--text-muted)" }}>
            Connected to: {tooltip.connected.join(", ")}
          </span>
        </div>
      )}

      {/* Legend */}
      <div style={{ display: "flex", gap: 20, marginTop: 16, flexWrap: "wrap" }}>
        {legendItems.map(({ type, label }) => (
          <div key={type} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: getNodeColors(type, dark),
              }}
            />
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
