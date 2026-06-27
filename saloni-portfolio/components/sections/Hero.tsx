"use client";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personalInfo, heroTagline, heroDescription } from "@/lib/data";

export default function Hero() {
  return (
    <section style={{
      padding: "56px 40px 64px",
      maxWidth: 960,
    }}>
      {/* Inline code signature */}
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        color: "var(--ide-text-comment)",
        marginBottom: 32,
        lineHeight: 1.7,
      }}>
        <div>
          <span style={{ color: "var(--syn-purple)" }}>export const </span>
          <span style={{ color: "var(--syn-yellow)" }}>developer</span>
          <span style={{ color: "var(--ide-text-soft)" }}> = {"{"}</span>
        </div>
        <div style={{ paddingLeft: 20 }}>
          <span style={{ color: "var(--syn-blue)" }}>name</span>
          <span style={{ color: "var(--ide-text-soft)" }}>: </span>
          <span style={{ color: "var(--syn-green)" }}>&quot;Saloni Kushal Saraf&quot;</span>
          <span style={{ color: "var(--ide-text-soft)" }}>,</span>
        </div>
        <div style={{ paddingLeft: 20 }}>
          <span style={{ color: "var(--syn-blue)" }}>role</span>
          <span style={{ color: "var(--ide-text-soft)" }}>: </span>
          <span style={{ color: "var(--syn-green)" }}>&quot;AI/ML Engineer · SWE · Data Analyst&quot;</span>
          <span style={{ color: "var(--ide-text-soft)" }}>,</span>
        </div>
        <div style={{ paddingLeft: 20 }}>
          <span style={{ color: "var(--syn-blue)" }}>status</span>
          <span style={{ color: "var(--ide-text-soft)" }}>: </span>
          <span style={{ color: "var(--accent)" }}>&quot;open_to_work&quot;</span>
          <span style={{ color: "var(--ide-text-soft)" }}>,</span>
        </div>
        <div>
          <span style={{ color: "var(--ide-text-soft)" }}>{"}"}</span>
          <span className="ide-cursor" />
        </div>
      </div>

      {/* Main content */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 60, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <h1 style={{
            fontSize: "clamp(36px, 4.5vw, 56px)",
            fontWeight: 800,
            color: "var(--ide-text)",
            marginBottom: 20,
          }}>
            {heroTagline.split("intelligent systems")[0]}
            <span style={{ color: "var(--accent)" }}>intelligent systems</span>
            {heroTagline.split("intelligent systems")[1]}
          </h1>

          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: 15,
            lineHeight: 1.75,
            color: "var(--ide-text-soft)",
            marginBottom: 36,
            maxWidth: 500,
            fontWeight: 400,
          }}>
            {heroDescription}
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
            <a href="#contact" style={btnPrimary}
              onMouseEnter={e => hoverIn(e, "var(--accent-hover)")}
              onMouseLeave={e => hoverOut(e, "var(--accent)")}>
              Get in touch
            </a>
            <a href="/SaloniSaraf_Resume.pdf" download style={btnOutline}
              onMouseEnter={e => outlineIn(e)}
              onMouseLeave={e => outlineOut(e)}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>$ </span>
              resume.pdf ↓
            </a>
            <a href="#about-map" style={btnOutline}
              onMouseEnter={e => outlineIn(e)}
              onMouseLeave={e => outlineOut(e)}>
              Career map ↓
            </a>
          </div>

          {/* Social */}
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { icon: <LinkedinIcon size={15} />, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: <GithubIcon size={15} />, href: personalInfo.github, label: "GitHub" },
              { icon: <Mail size={15} />, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={label} style={socialBtn}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = "var(--ide-text-muted)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--ide-border)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <div style={{
            width: 200,
            height: 200,
            borderRadius: 16,
            background: "linear-gradient(135deg, rgba(212,80,122,0.15) 0%, rgba(121,192,255,0.15) 100%)",
            border: "1px solid var(--ide-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Grid lines */}
            <div style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "linear-gradient(var(--ide-border) 1px, transparent 1px), linear-gradient(90deg, var(--ide-border) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
              opacity: 0.4,
            }} />
            <span style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 52,
              fontWeight: 800,
              color: "var(--accent)",
              position: "relative",
              zIndex: 1,
              letterSpacing: "-0.04em",
            }}>
              SS
            </span>
          </div>
          <p style={{
            fontFamily: "var(--font-mono)",
            textAlign: "center",
            fontSize: 10,
            color: "var(--ide-text-muted)",
            marginTop: 10,
            letterSpacing: "0.02em",
          }}>
            {personalInfo.location} · {personalInfo.citizenship}
          </p>
        </div>
      </div>
    </section>
  );
}

/* Inline style helpers */
const btnPrimary: React.CSSProperties = {
  padding: "10px 20px",
  borderRadius: 8,
  background: "var(--accent)",
  color: "#fff",
  fontSize: 13,
  fontWeight: 600,
  textDecoration: "none",
  display: "inline-block",
  fontFamily: "var(--font-body)",
};

const btnOutline: React.CSSProperties = {
  padding: "10px 20px",
  borderRadius: 8,
  border: "1px solid var(--ide-border)",
  color: "var(--ide-text-soft)",
  fontSize: 13,
  fontWeight: 500,
  textDecoration: "none",
  display: "inline-block",
  fontFamily: "var(--font-body)",
  background: "transparent",
};

const socialBtn: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: 8,
  border: "1px solid var(--ide-border)",
  color: "var(--ide-text-muted)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
};

function hoverIn(e: React.MouseEvent, bg: string) {
  (e.currentTarget as HTMLElement).style.background = bg;
  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
}
function hoverOut(e: React.MouseEvent, bg: string) {
  (e.currentTarget as HTMLElement).style.background = bg;
  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
}
function outlineIn(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
}
function outlineOut(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.borderColor = "var(--ide-border)";
  (e.currentTarget as HTMLElement).style.color = "var(--ide-text-soft)";
  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
}
