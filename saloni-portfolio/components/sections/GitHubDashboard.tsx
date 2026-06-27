"use client";
import { useEffect, useState, useRef } from "react";
import { Star, GitFork, RefreshCw, ExternalLink } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface Profile {
  public_repos: number;
  followers: number;
  created_at: string;
}

interface LangData {
  [lang: string]: number;
}

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  "C#": "#178600",
  HTML: "#E34F26",
  CSS: "#563D7C",
  Jupyter: "#DA5B0B",
  Shell: "#89E051",
};

function timeAgo(date: string) {
  const d = new Date(date);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  return `${Math.floor(diff / 2592000)}mo ago`;
}

function DonutChart({ data }: { data: LangData }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const entries = Object.entries(data).slice(0, 6);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || total === 0) return;
    const ctx = c.getContext("2d")!;
    const W = c.width, H = c.height;
    const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 8, inner = r * 0.55;
    ctx.clearRect(0, 0, W, H);
    let start = -Math.PI / 2;
    entries.forEach(([lang, bytes]) => {
      const angle = (bytes / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + angle);
      ctx.closePath();
      ctx.fillStyle = LANG_COLORS[lang] || "#888";
      ctx.fill();
      start += angle;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = "var(--card-bg)";
    ctx.fill();
  }, [data, total, entries]);

  return <canvas ref={canvasRef} width={130} height={130} style={{ width: 130, height: 130 }} />;
}

export default function GitHubDashboard() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [langs, setLangs] = useState<LangData>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function fetchData() {
    setLoading(true); setError(false);
    try {
      const res = await fetch("/api/github");
      if (!res.ok) throw new Error("failed");
      const data = await res.json();
      setRepos(data.repos || []);
      setProfile(data.profile || null);
      setLangs(data.langs || {});
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  const topLangs = Object.entries(langs).slice(0, 6);
  const totalBytes = Object.values(langs).reduce((a, b) => a + b, 0);

  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 8 }}>
        <div>
          <SectionLabel>GitHub</SectionLabel>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)" }}>
            GitHub activity{" "}
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 500, color: "#22c55e", background: "#22c55e18", padding: "3px 8px", borderRadius: 20, border: "1px solid #22c55e30" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} /> Live
            </span>
          </h2>
        </div>
        <button
          onClick={fetchData}
          style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--card-bg)", color: "var(--text-soft)", fontSize: 12, cursor: "pointer" }}
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {loading && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 28 }}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} style={{ height: 100, background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 12, animation: "pulse 1.5s ease infinite" }} />
          ))}
        </div>
      )}

      {error && (
        <div style={{ marginTop: 28, textAlign: "center", padding: 40, background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 14 }}>
          <p style={{ color: "var(--text-muted)", marginBottom: 12 }}>GitHub data unavailable</p>
          <button onClick={fetchData} style={{ padding: "8px 18px", borderRadius: 8, background: "var(--accent)", color: "#fff", border: "none", cursor: "pointer", fontSize: 13 }}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Profile stats */}
          {profile && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, margin: "28px 0" }}>
              {[
                { label: "Public Repos", value: profile.public_repos },
                { label: "Followers", value: profile.followers },
                { label: "Top Language", value: topLangs[0]?.[0] || "—" },
                { label: "Member Since", value: new Date(profile.created_at).getFullYear() },
              ].map((s) => (
                <div key={s.label} style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 16px" }}>
                  <p style={{ fontSize: 22, fontWeight: 700, color: "var(--accent)", letterSpacing: "-0.02em" }}>{s.value}</p>
                  <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</p>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 20, alignItems: "start", marginBottom: 24 }}>
            {/* Language chart */}
            {topLangs.length > 0 && (
              <div style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 14, padding: "20px" }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: "var(--text-soft)", marginBottom: 16 }}>Languages</p>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                  <DonutChart data={langs} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {topLangs.map(([lang, bytes]) => (
                    <div key={lang} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: LANG_COLORS[lang] || "#888", flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: "var(--text-soft)", flex: 1 }}>{lang}</span>
                      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{totalBytes ? ((bytes / totalBytes) * 100).toFixed(1) : 0}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Repo grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
              {repos.slice(0, 6).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    padding: "16px",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", flex: 1, marginRight: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {repo.name}
                    </p>
                    <ExternalLink size={11} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                  </div>
                  {repo.description && (
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10, lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {repo.description}
                    </p>
                  )}
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    {repo.language && (
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 7, height: 7, borderRadius: "50%", background: LANG_COLORS[repo.language] || "#888" }} />
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{repo.language}</span>
                      </div>
                    )}
                    {repo.stargazers_count > 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <Star size={10} color="var(--text-muted)" />
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{repo.stargazers_count}</span>
                      </div>
                    )}
                    {repo.forks_count > 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <GitFork size={10} color="var(--text-muted)" />
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{repo.forks_count}</span>
                      </div>
                    )}
                    <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: "auto" }}>{timeAgo(repo.updated_at)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
