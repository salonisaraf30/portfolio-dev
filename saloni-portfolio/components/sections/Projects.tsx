"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import Tag from "@/components/ui/Tag";

/* ── per-project canvas animations ── */

function AgentNetworkAnim({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const W = c.width, H = c.height;
    const nodes = [
      { x: W / 2, y: 20 },
      { x: W * 0.15, y: 65 }, { x: W * 0.38, y: 65 }, { x: W * 0.62, y: 65 }, { x: W * 0.85, y: 65 },
      { x: W * 0.3, y: 110 }, { x: W * 0.7, y: 110 },
    ];
    const edges = [[0,1],[0,2],[0,3],[0,4],[1,5],[3,5],[2,6],[4,6]];
    let pulses: {from:number;to:number;t:number}[] = [];
    let frame = 0;
    let raf = 0;
    function draw() {
      ctx.clearRect(0,0,W,H);
      // edges
      edges.forEach(([a,b])=>{
        ctx.beginPath();
        ctx.moveTo(nodes[a].x,nodes[a].y);
        ctx.lineTo(nodes[b].x,nodes[b].y);
        ctx.strokeStyle=`${accent}40`;
        ctx.lineWidth=1;
        ctx.stroke();
      });
      // pulses
      const next: typeof pulses = [];
      pulses.forEach(p=>{
        const a=nodes[p.from],b=nodes[p.to];
        const x=a.x+(b.x-a.x)*p.t, y=a.y+(b.y-a.y)*p.t;
        ctx.beginPath();ctx.arc(x,y,2.5,0,Math.PI*2);
        ctx.fillStyle=`${accent}${Math.round((1-p.t)*255).toString(16).padStart(2,"0")}`;
        ctx.fill();
        if(p.t+0.04<1) next.push({...p,t:p.t+0.04});
      });
      pulses=next;
      // nodes
      nodes.forEach(n=>{
        ctx.beginPath();ctx.arc(n.x,n.y,6,0,Math.PI*2);
        ctx.fillStyle=`${accent}30`;ctx.fill();
        ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.stroke();
      });
      if(frame%20===0) {
        const [a,b]=edges[Math.floor(Math.random()*edges.length)];
        pulses.push({from:a,to:b,t:0});
      }
      frame++;
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(raf);
  }, [accent]);
  return <canvas ref={ref} width={340} height={130} style={{width:"100%",height:130}} />;
}

function TextMorphAnim({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const W = c.width, H = c.height;
    const pairs = [
      ["Merhaba", "Hello"],
      ["Yapay Zeka", "AI"],
      ["Dil", "Language"],
    ];
    let idx = 0, phase = 0;
    let raf = 0;
    function draw() {
      ctx.clearRect(0,0,W,H);
      const [src, dst] = pairs[idx % pairs.length];
      const alpha1 = phase < 40 ? 1 : Math.max(0, 1 - (phase-40)/20);
      const alpha2 = phase < 50 ? 0 : Math.min(1, (phase-50)/20);
      ctx.textAlign="center";
      ctx.font=`600 20px 'SF Mono','Fira Code',monospace`;
      ctx.fillStyle=`${accent}${Math.round(alpha1*255).toString(16).padStart(2,"0")}`;
      ctx.fillText(src, W*0.3, H/2+7);
      ctx.font=`18px sans-serif`;
      ctx.fillStyle=`${accent}80`;
      ctx.fillText("→", W*0.5, H/2+7);
      ctx.font=`600 20px Inter,sans-serif`;
      ctx.fillStyle=`${accent}${Math.round(alpha2*255).toString(16).padStart(2,"0")}`;
      ctx.fillText(dst, W*0.72, H/2+7);
      phase++;
      if(phase>80){phase=0;idx++;}
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(raf);
  }, [accent]);
  return <canvas ref={ref} width={340} height={130} style={{width:"100%",height:130}} />;
}

function WaveformAnim({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const W = c.width, H = c.height;
    let t = 0, raf = 0;
    function draw() {
      ctx.clearRect(0,0,W,H);
      ctx.beginPath();
      for(let x=0;x<W;x++){
        const freq1=Math.sin((x/W)*Math.PI*8+t)*18;
        const freq2=Math.sin((x/W)*Math.PI*4+t*0.7)*10;
        const y=H/2+freq1+freq2;
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.stroke();
      // pulse dot
      const dotX=(Math.sin(t*0.5)+1)/2*W;
      ctx.beginPath();ctx.arc(dotX,H/2,5,0,Math.PI*2);
      ctx.fillStyle=accent;ctx.fill();
      t+=0.07;
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(raf);
  }, [accent]);
  return <canvas ref={ref} width={340} height={130} style={{width:"100%",height:130}} />;
}

function EcgAnim({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const W = c.width, H = c.height;
    let offset = 0, raf = 0;
    function ecgY(x: number) {
      const xn = x % 100;
      if(xn<20) return 0;
      if(xn<25) return -5;
      if(xn<30) return 5;
      if(xn<32) return -40;
      if(xn<35) return 50;
      if(xn<37) return -15;
      if(xn<42) return 8;
      if(xn<60) return 0;
      if(xn<65) return 12;
      if(xn<70) return 0;
      return 0;
    }
    function draw() {
      ctx.clearRect(0,0,W,H);
      ctx.beginPath();
      for(let i=0;i<W;i++){
        const y=H/2+ecgY(i+offset);
        i===0?ctx.moveTo(0,y):ctx.lineTo(i,y);
      }
      ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.stroke();
      // label
      ctx.font="11px 'SF Mono',monospace";
      ctx.fillStyle=`${accent}cc`;
      ctx.fillText("NORMAL SINUS", 12, 20);
      offset+=1.5;
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(raf);
  }, [accent]);
  return <canvas ref={ref} width={340} height={130} style={{width:"100%",height:130}} />;
}

function ProjectHeader({ animation, accentDark }: { animation: string; accentDark: string }) {
  if (animation === "agent-network") return <AgentNetworkAnim accent={accentDark} />;
  if (animation === "text-morph") return <TextMorphAnim accent={accentDark} />;
  if (animation === "waveform") return <WaveformAnim accent={accentDark} />;
  if (animation === "ecg") return <EcgAnim accent={accentDark} />;
  return null;
}

/* ── mini "window chrome" preview, echoes the Terminal component ── */
function LivePreview({ animation, accent }: { animation: string; accent: string }) {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 10,
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "8px 10px",
          borderBottom: "1px solid var(--border)",
          background: "var(--card-bg-2)",
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#FF5F56" }} />
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#FFBD2E" }} />
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#27C93F" }} />
        <span
          style={{
            marginLeft: 6,
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--text-muted)",
          }}
        >
          live preview
        </span>
      </div>
      <div style={{ padding: "10px 12px" }}>
        <ProjectHeader animation={animation} accentDark={accent} />
      </div>
    </div>
  );
}

function ProjectCard({
  p,
  index,
  featured,
  open,
  onToggle,
}: {
  p: (typeof projects)[number];
  index: number;
  featured?: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const accent = p.accentDark;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      className={featured ? "project-card-featured" : undefined}
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: 24,
        display: "grid",
        gridTemplateColumns: featured ? undefined : "1fr",
        gap: featured ? 28 : 16,
        gridColumn: featured ? "1 / -1" : undefined,
      }}
      whileHover={{ y: -4 }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = accent; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
    >
      <div>
        <LivePreview animation={p.animation} accent={accent} />
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--text-muted)",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div style={{ height: 1, flex: 1, background: "var(--border-light)" }} />
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "3px 9px",
              borderRadius: 20,
              background: `${accent}18`,
              color: accent,
              whiteSpace: "nowrap",
            }}
          >
            {p.impact}
          </span>
        </div>

        <p style={{ fontSize: 12, color: accent, fontWeight: 600, marginBottom: 6, letterSpacing: "0.01em" }}>
          {p.tagline}
        </p>
        <h3
          style={{
            fontSize: featured ? 24 : 19,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 10,
          }}
        >
          {p.title}
        </h3>
        <p style={{ fontSize: 14, color: "var(--text-soft)", lineHeight: 1.65, marginBottom: 14 }}>
          {p.description}
        </p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              style={{ overflow: "hidden" }}
            >
              <ul
                style={{
                  listStyle: "none",
                  padding: "2px 0 0",
                  margin: "0 0 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  borderLeft: `2px solid ${accent}30`,
                }}
              >
                {p.details.map((d) => (
                  <li key={d} style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5, paddingLeft: 12 }}>
                    <span style={{ color: accent }}>·</span>{d}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
          {p.tags.map((t) => <Tag key={t} label={t} accentColor={accent} />)}
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: "auto" }}>
          <button
            onClick={onToggle}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              fontWeight: 600,
              color: accent,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {open ? <><ChevronUp size={13} /> Less</> : <><ChevronDown size={13} /> Details</>}
          </button>
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                fontWeight: 600,
                color: "var(--text-muted)",
                textDecoration: "none",
                marginLeft: "auto",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = accent; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              <ExternalLink size={12} /> View
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 1040, margin: "0 auto" }}>
      <SectionLabel>Projects</SectionLabel>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: 40,
        }}
      >
        Featured work
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 20,
        }}
      >
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            p={p}
            index={i}
            featured={i === 0}
            open={!!expanded[p.id]}
            onToggle={() => setExpanded((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
          />
        ))}
      </div>
    </section>
  );
}
