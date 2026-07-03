"use client";
import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personalInfo } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Contact() {
  return (
    <section
      style={{
        padding: "48px 40px 64px",
        maxWidth: 960,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <SectionLabel>Contact</SectionLabel>
      <h2
        style={{
          fontSize: 36,
          fontWeight: 700,
          letterSpacing: "-0.025em",
          color: "var(--text)",
          marginBottom: 16,
        }}
      >
        Let&apos;s build something together
      </h2>
      <p
        style={{
          fontSize: 16,
          color: "var(--text-soft)",
          maxWidth: 480,
          margin: "0 auto 40px",
          lineHeight: 1.6,
        }}
      >
        I&apos;m actively looking for AI/ML Engineer and Software Engineer roles. Open to full-time
        positions in the US.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 32 }}>
        <a
          href={`mailto:${personalInfo.email}`}
          style={{
            padding: "12px 28px",
            borderRadius: 10,
            background: "var(--accent)",
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--accent)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          }}
        >
          <Mail size={15} strokeWidth={2} /> {personalInfo.email}
        </a>

        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "12px 22px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            color: "var(--text)",
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            (e.currentTarget as HTMLElement).style.color = "var(--accent)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLElement).style.color = "var(--text)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          }}
        >
          <LinkedinIcon size={15} /> LinkedIn
        </a>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "12px 22px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            color: "var(--text)",
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            (e.currentTarget as HTMLElement).style.color = "var(--accent)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLElement).style.color = "var(--text)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          }}
        >
          <GithubIcon size={15} /> GitHub
        </a>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <MapPin size={13} color="var(--text-muted)" />
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{personalInfo.location}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Phone size={13} color="var(--text-muted)" />
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{personalInfo.phone}</span>
        </div>
      </div>
    </section>
  );
}
