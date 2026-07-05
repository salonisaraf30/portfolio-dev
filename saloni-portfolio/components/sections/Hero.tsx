"use client";
import { motion, type Variants } from "framer-motion";
import { Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personalInfo, heroTagline, heroDescription } from "@/lib/data";
import TerminalToggle from "./TerminalToggle";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] } },
};

export default function Hero() {
  return (
    <section
      id="about"
      style={{
        padding: "calc(var(--nav-height) + 48px) 40px 40px",
        maxWidth: 1100,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        minHeight: "calc(100dvh - 1px)",
      }}
    >
      <div className="hero-grid" style={{ display: "flex", alignItems: "flex-start", gap: 64, flexWrap: "wrap", flex: 1 }}>
        <motion.div
          className="hero-text"
          style={{ flex: 1, minWidth: 280 }}
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={item}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "6px 12px",
              borderRadius: 20,
              border: "1px solid var(--border)",
              background: "var(--card-bg)",
              marginBottom: 20,
            }}
          >
            <span style={{ position: "relative", width: 7, height: 7, flexShrink: 0 }}>
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: "var(--accent)",
                }}
              />
              <span
                className="pulse-ring"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: "var(--accent)",
                }}
              />
            </span>
            <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-soft)" }}>
              Open to work · full-time roles in the US
            </span>
          </motion.div>

          <motion.p
            variants={item}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 18,
            }}
          >
            AI/ML Engineer · SWE · Data Analyst
          </motion.p>

          <motion.h1
            variants={item}
            style={{
              fontSize: "clamp(32px, 4.5vw, 54px)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              marginBottom: 20,
            }}
          >
            {heroTagline.split("intelligent systems")[0]}
            <span style={{ color: "var(--accent)" }}>intelligent systems</span>
            {heroTagline.split("intelligent systems")[1]}
          </motion.h1>

          <motion.p
            variants={item}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 16,
              lineHeight: 1.75,
              color: "var(--text-soft)",
              marginBottom: 32,
              maxWidth: 520,
            }}
          >
            {heroDescription}
          </motion.p>

          <motion.div variants={item} className="hero-row" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
            <a
              href="#contact"
              style={btnPrimary}
              onMouseEnter={(e) => hoverIn(e)}
              onMouseLeave={(e) => hoverOut(e)}
            >
              Get in touch
            </a>
            <a
              href="/SaloniSaraf_Resume.pdf"
              download
              style={btnOutline}
              onMouseEnter={(e) => outlineIn(e)}
              onMouseLeave={(e) => outlineOut(e)}
            >
              Download résumé
            </a>
          </motion.div>

          <motion.div variants={item} className="hero-row" style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {[
              { icon: <LinkedinIcon size={15} />, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: <GithubIcon size={15} />, href: personalInfo.github, label: "GitHub" },
              { icon: <Mail size={15} />, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={socialBtn}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {icon}
              </a>
            ))}
          </motion.div>

          <motion.div variants={item}>
            <TerminalToggle />
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-photo"
          style={{ position: "relative", flexShrink: 0, alignSelf: "flex-start" }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            style={{
              width: 220,
              height: 220,
              borderRadius: 20,
              border: "1px solid var(--border)",
              overflow: "hidden",
              position: "relative",
              boxShadow: "var(--shadow-md)",
              margin: "0 auto",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo.jpeg"
              alt="Saloni Saraf"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
          </motion.div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              textAlign: "center",
              fontSize: 11,
              color: "var(--text-muted)",
              marginTop: 12,
              letterSpacing: "0.02em",
            }}
          >
            {personalInfo.location} · {personalInfo.citizenship}
          </p>
        </motion.div>
      </div>

      {/* ── scroll cue ── */}
      <motion.a
        href="#expertise"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        style={{
          alignSelf: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          marginTop: 32,
          color: "var(--text-muted)",
          textDecoration: "none",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--accent)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
      >
        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.05em" }}>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ display: "flex" }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>

      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        .pulse-ring { animation: pulse-ring 1.8s ease-out infinite; }

        @media (max-width: 720px) {
          .hero-grid { flex-direction: column-reverse; align-items: center !important; gap: 32px !important; }
          .hero-text { text-align: center; }
          .hero-text .hero-row { justify-content: center; }
        }
      `}</style>
    </section>
  );
}

const btnPrimary: React.CSSProperties = {
  padding: "12px 24px",
  borderRadius: 10,
  background: "var(--accent)",
  color: "#fff",
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "none",
  display: "inline-block",
  fontFamily: "var(--font-body)",
};

const btnOutline: React.CSSProperties = {
  padding: "12px 24px",
  borderRadius: 10,
  border: "1px solid var(--border)",
  color: "var(--text-soft)",
  fontSize: 14,
  fontWeight: 500,
  textDecoration: "none",
  display: "inline-block",
  fontFamily: "var(--font-body)",
  background: "var(--card-bg)",
};

const socialBtn: React.CSSProperties = {
  width: 38,
  height: 38,
  borderRadius: 10,
  border: "1px solid var(--border)",
  color: "var(--text-muted)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
};

function hoverIn(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)";
  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
}
function hoverOut(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.background = "var(--accent)";
  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
}
function outlineIn(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
}
function outlineOut(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
  (e.currentTarget as HTMLElement).style.color = "var(--text-soft)";
  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
}
