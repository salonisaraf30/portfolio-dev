"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

interface AgentNode {
  id: string;
  label: string;
  subtitle: string;
  xPct: number;
  yPct: number;
  color: string;
  radius: number;
}

interface PipelineStep {
  step: number;
  agentId: string;
  log: string;
  delay: number;
}

const AGENTS: AgentNode[] = [
  { id: "orch", label: "Orchestrator", subtitle: "Coordinates pipeline", xPct: 50, yPct: 8, color: "#D4507A", radius: 28 },
  { id: "scraper", label: "Web Scraper", subtitle: "Fetches competitor pages", xPct: 15, yPct: 32, color: "#7C4DFF", radius: 22 },
  { id: "differ", label: "HTML Differ", subtitle: "Detects page changes", xPct: 38, yPct: 42, color: "#7C4DFF", radius: 20 },
  { id: "signal", label: "Signal Detector", subtitle: "Identifies key signals", xPct: 50, yPct: 62, color: "#D85A30", radius: 22 },
  { id: "analyzer", label: "Analyzer", subtitle: "Processes with Nemotron", xPct: 72, yPct: 42, color: "#D85A30", radius: 22 },
  { id: "insight", label: "Insight Gen", subtitle: "Claude API reasoning", xPct: 85, yPct: 65, color: "#1D9E75", radius: 22 },
  { id: "digest", label: "Digest Writer", subtitle: "Weekly AI summary", xPct: 50, yPct: 88, color: "#1D9E75", radius: 24 },
];

const PIPELINE_EDGES = [
  ["orch","scraper"],["scraper","differ"],["differ","signal"],
  ["orch","analyzer"],["signal","analyzer"],["analyzer","insight"],
  ["insight","digest"],["signal","digest"],["digest","orch"],
];

const STEPS: PipelineStep[] = [
  { step: 1, agentId: "orch", log: "Orchestrator initialized — triggering 6-hour pipeline cycle", delay: 0 },
  { step: 2, agentId: "scraper", log: "Web Scraper activated — fetching 12 competitor pages via Node.js Fetch API", delay: 800 },
  { step: 3, agentId: "differ", log: "HTML Differ processing — comparing snapshots with Cheerio diffing engine", delay: 1600 },
  { step: 4, agentId: "signal", log: "Signal Detector found 3 new signals — pricing change, feature launch, blog post", delay: 2600 },
  { step: 5, agentId: "analyzer", log: "Analyzer reasoning via NVIDIA Nemotron — classifying signal severity and impact", delay: 3600 },
  { step: 6, agentId: "insight", log: "Insight Generator engaged Claude API — producing strategic recommendations", delay: 4800 },
  { step: 7, agentId: "digest", log: "Digest Writer compiling weekly summary — 3 signals, 2 insights, 1 alert generated", delay: 6000 },
  { step: 8, agentId: "orch", log: "Pipeline complete — results stored in Supabase, next run in 6 hours", delay: 7200 },
];

interface LogEntry {
  step: number;
  agentId: string;
  log: string;
  time: string;
}

export default function AgentDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const dark = true;

  const [activeAgents, setActiveAgents] = useState<Set<string>>(new Set());
  const [completeAgents, setCompleteAgents] = useState<Set<string>>(new Set());
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [running, setRunning] = useState(false);
  const [manualStep, setManualStep] = useState(0);
  const [mode, setMode] = useState<"idle" | "auto" | "manual">("idle");

  const pulsesRef = useRef<{from:string;to:string;t:number}[]>([]);
  const animRef = useRef<number>(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function addLog(step: PipelineStep) {
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}:${now.getSeconds().toString().padStart(2,"0")}`;
    setLogs((prev) => [...prev, { step: step.step, agentId: step.agentId, log: step.log, time }]);
    setTimeout(() => {
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }, 50);
  }

  function activateStep(step: PipelineStep, isLast: boolean) {
    setActiveAgents((prev) => { const s=new Set(prev); s.add(step.agentId); return s; });
    addLog(step);
    setTimeout(() => {
      setActiveAgents((prev) => { const s=new Set(prev); s.delete(step.agentId); return s; });
      setCompleteAgents((prev) => { const s=new Set(prev); s.add(step.agentId); return s; });
      if (isLast) setRunning(false);
    }, 600);
  }

  const runAuto = useCallback(() => {
    setRunning(true);
    setMode("auto");
    setActiveAgents(new Set());
    setCompleteAgents(new Set());
    setLogs([]);
    pulsesRef.current = [];
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    STEPS.forEach((step, i) => {
      const t = setTimeout(() => activateStep(step, i === STEPS.length - 1), step.delay);
      timersRef.current.push(t);
    });
  }, []);

  function stepManual() {
    if (manualStep === 0) {
      setMode("manual");
      setActiveAgents(new Set());
      setCompleteAgents(new Set());
      setLogs([]);
      pulsesRef.current = [];
    }
    if (manualStep >= STEPS.length) return;
    const step = STEPS[manualStep];
    activateStep(step, manualStep === STEPS.length - 1);
    setManualStep((s) => s + 1);
  }

  function reset() {
    timersRef.current.forEach(clearTimeout);
    setRunning(false);
    setMode("idle");
    setActiveAgents(new Set());
    setCompleteAgents(new Set());
    setLogs([]);
    setManualStep(0);
    pulsesRef.current = [];
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const dpr = window.devicePixelRatio || 1;
    let W = 0, H = 0;

    function resize() {
      if (!canvas || !container) return;
      W = container.clientWidth; H = container.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    function np(n: AgentNode) { return { x: (n.xPct/100)*W, y: (n.yPct/100)*H }; }

    function draw() {
      if (!canvas) return;
      const ctx = canvas.getContext("2d")!;
      ctx.save(); ctx.scale(dpr,dpr);
      ctx.clearRect(0,0,W,H);

      const borderCol = dark ? "#3E3338" : "#E8DDE2";

      // Edges
      PIPELINE_EDGES.forEach(([fid,tid])=>{
        const fa=AGENTS.find(n=>n.id===fid)!, ta=AGENTS.find(n=>n.id===tid)!;
        const fp=np(fa), tp=np(ta);
        const isActive = activeAgents.has(fid) || activeAgents.has(tid) || completeAgents.has(fid);
        ctx.beginPath(); ctx.moveTo(fp.x,fp.y); ctx.lineTo(tp.x,tp.y);
        ctx.strokeStyle = isActive ? fa.color : borderCol;
        ctx.lineWidth = isActive ? 1.5 : 1;
        ctx.setLineDash(isActive ? [] : [4,4]);
        ctx.stroke(); ctx.setLineDash([]);
      });

      // Pulses
      if(activeAgents.size>0 && Math.random()<0.2){
        activeAgents.forEach(aid=>{
          const edges=PIPELINE_EDGES.filter(([f])=>f===aid);
          if(edges.length>0){
            const [f,t]=edges[Math.floor(Math.random()*edges.length)];
            pulsesRef.current.push({from:f,to:t,t:0});
          }
        });
      }
      const nextPulses:{from:string;to:string;t:number}[]=[];
      pulsesRef.current.forEach(p=>{
        const fa=AGENTS.find(n=>n.id===p.from)!, ta=AGENTS.find(n=>n.id===p.to)!;
        const fp=np(fa),tp=np(ta);
        const x=fp.x+(tp.x-fp.x)*p.t, y=fp.y+(tp.y-fp.y)*p.t;
        ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);
        const col=fa.color;
        ctx.fillStyle=`${col}${Math.round((1-p.t)*255).toString(16).padStart(2,"0")}`;
        ctx.fill();
        if(p.t+0.025<1) nextPulses.push({...p,t:p.t+0.025});
      });
      pulsesRef.current=nextPulses;

      // Nodes
      AGENTS.forEach(n=>{
        const {x,y}=np(n);
        const isActive=activeAgents.has(n.id);
        const isDone=completeAgents.has(n.id);

        if(isActive){
          const grad=ctx.createRadialGradient(x,y,n.radius,x,y,n.radius*2.5);
          grad.addColorStop(0,`${n.color}50`); grad.addColorStop(1,`${n.color}00`);
          ctx.beginPath(); ctx.arc(x,y,n.radius*2.5,0,Math.PI*2);
          ctx.fillStyle=grad; ctx.fill();
        }

        ctx.beginPath(); ctx.arc(x,y,n.radius,0,Math.PI*2);
        ctx.fillStyle = isActive ? `${n.color}40` : isDone ? `${n.color}25` : `${n.color}15`;
        ctx.fill();
        ctx.strokeStyle = n.color;
        ctx.lineWidth = isActive ? 2.5 : isDone ? 2 : 1;
        ctx.stroke();

        // Status dot
        if(isDone){
          ctx.beginPath(); ctx.arc(x+n.radius-4,y-n.radius+4,5,0,Math.PI*2);
          ctx.fillStyle="#22c55e"; ctx.fill();
          ctx.strokeStyle=dark?"#1A1618":"#FAF8F9"; ctx.lineWidth=1.5; ctx.stroke();
        } else if(isActive){
          const pulse=(Math.sin(Date.now()*0.008)+1)/2;
          ctx.beginPath(); ctx.arc(x+n.radius-4,y-n.radius+4,4+pulse*2,0,Math.PI*2);
          ctx.fillStyle=n.color; ctx.fill();
        }

        ctx.textAlign="center";
        ctx.fillStyle=dark?"#B8A5AD":"#6B5D63";
        ctx.font=`${isActive?600:500} 10px Inter,sans-serif`;
        ctx.fillText(n.label, x, y+n.radius+13);

        ctx.restore();
        ctx.save();
        ctx.scale(dpr,dpr);
      });

      ctx.restore();
      animRef.current=requestAnimationFrame(draw);
    }
    animRef.current=requestAnimationFrame(draw);
    return ()=>{ cancelAnimationFrame(animRef.current); ro.disconnect(); };
  }, [dark, activeAgents, completeAgents]);

  const legendItems = [
    { color: "#D4507A", label: "Orchestrator" },
    { color: "#7C4DFF", label: "Data collection" },
    { color: "#D85A30", label: "Analysis" },
    { color: "#1D9E75", label: "Generation" },
  ];

  return (
    <section id="demos" style={{ padding: "48px 40px 64px", maxWidth: 960 }}>
      <SectionLabel>Live Demo</SectionLabel>
      <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 8 }}>
        Agent Orchestration Visualizer
      </h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 28 }}>
        Interactive simulation of CompetitorPulse&apos;s 7-agent AI pipeline. Run it or step through each agent.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
        {/* Canvas */}
        <div>
          <div
            ref={containerRef}
            style={{
              width: "100%",
              height: 380,
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
            {legendItems.map((l) => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 9, height: 9, borderRadius: "50%", background: l.color }} />
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Controls + Log */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Controls */}
          <div
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <button
              onClick={runAuto}
              disabled={running}
              style={{
                padding: "9px 16px",
                borderRadius: 8,
                background: running ? "var(--border)" : "var(--accent)",
                color: running ? "var(--text-muted)" : "#fff",
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: running ? "not-allowed" : "pointer",
              }}
            >
              Run pipeline
            </button>
            <button
              onClick={stepManual}
              disabled={running || manualStep >= STEPS.length}
              style={{
                padding: "9px 16px",
                borderRadius: 8,
                background: "none",
                border: "1px solid var(--border)",
                color: running ? "var(--text-muted)" : "var(--text)",
                fontSize: 13,
                fontWeight: 600,
                cursor: running || manualStep >= STEPS.length ? "not-allowed" : "pointer",
              }}
            >
              {manualStep > 0 ? `Step ${manualStep}/8` : "Step through"}
            </button>
            <button
              onClick={reset}
              style={{
                padding: "9px 16px",
                borderRadius: 8,
                background: "none",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reset
            </button>
          </div>

          {/* Activity log */}
          <div
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "10px 14px",
                borderBottom: "1px solid var(--border-light)",
                fontSize: 11,
                fontWeight: 600,
                color: "var(--text-muted)",
                fontFamily: "'SF Mono','Fira Code',monospace",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Activity Log
            </div>
            <div
              ref={logRef}
              style={{ height: 220, overflowY: "auto", padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}
            >
              {logs.length === 0 ? (
                <p style={{ fontSize: 12, color: "var(--text-muted)", fontStyle: "italic", textAlign: "center", marginTop: 80 }}>
                  Click &apos;Run pipeline&apos; or &apos;Step through&apos; to start the simulation.
                </p>
              ) : (
                logs.map((entry, i) => {
                  const agent = AGENTS.find((a) => a.id === entry.agentId)!;
                  return (
                    <div
                      key={i}
                      style={{
                        padding: "8px 10px",
                        background: "var(--accent-lighter)",
                        borderRadius: 8,
                        borderLeft: `3px solid ${agent.color}`,
                      }}
                    >
                      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 3 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: agent.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'SF Mono',monospace", fontSize: 10, fontWeight: 600, color: agent.color }}>
                          {agent.label}
                        </span>
                        <span style={{ fontSize: 10, color: "var(--text-muted)", marginLeft: "auto" }}>{entry.time}</span>
                      </div>
                      <p style={{ fontSize: 11, color: "var(--text-soft)", lineHeight: 1.4 }}>{entry.log}</p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Built with bar */}
      <div
        style={{
          marginTop: 16,
          padding: "12px 18px",
          background: "var(--accent-lighter)",
          border: "1px solid var(--border-light)",
          borderRadius: 10,
          fontSize: 12,
          color: "var(--text-muted)",
        }}
      >
        <strong style={{ color: "var(--text-soft)" }}>Built with:</strong> Next.js 14, TypeScript,
        NVIDIA Nemotron via OpenRouter, Claude API, Supabase, PostgreSQL, Vercel Cron Jobs —
        pipeline runs every 6 hours in production.
      </div>
    </section>
  );
}
