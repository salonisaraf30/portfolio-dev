import Hero from "@/components/sections/Hero";
import CareerConstellation from "@/components/sections/CareerConstellation";
import ImpactStats from "@/components/sections/ImpactStats";
import DomainFocus from "@/components/sections/DomainFocus";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import AgentDemo from "@/components/sections/AgentDemo";
import NmtDemo from "@/components/sections/NmtDemo";
import GitHubDashboard from "@/components/sections/GitHubDashboard";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

function CodeComment({ text }: { text: string }) {
  return (
    <p style={{
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--ide-text-comment)",
      padding: "24px 40px 0",
      letterSpacing: "0.01em",
      userSelect: "none",
    }}>
      <span style={{ color: "var(--ide-text-muted)" }}>{"// "}</span>
      {text}
    </p>
  );
}

function SectionDivider() {
  return (
    <div style={{
      height: 1,
      background: "var(--ide-border-sub)",
      margin: "0 40px",
      opacity: 0.5,
    }} />
  );
}

export default function Home() {
  return (
    <main>
      {/* ── about.tsx ────────────────────────────── */}
      <section id="about" className="ide-section">
        <CodeComment text="about.tsx — Personal info, mission, career overview" />
        <Hero />
      </section>

      <SectionDivider />

      {/* ── career map (still in about) ─────────── */}
      <section id="about-map" style={{ scrollMarginTop: 16 }}>
        <CodeComment text="career-map.tsx — Interactive constellation of experience, education & skills" />
        <CareerConstellation />
      </section>

      <SectionDivider />

      {/* ── impact (still in about) ─────────────── */}
      <section style={{ background: "var(--accent-lighter)" }}>
        <CodeComment text="const impact = { results: 'measured in production' }" />
        <ImpactStats />
      </section>

      <SectionDivider />

      <section style={{ background: "var(--accent-lighter)" }}>
        <CodeComment text="enum Domain { AI_ML = 0, Software = 1, Data = 2 }" />
        <DomainFocus />
      </section>

      <SectionDivider />

      {/* ── education ───────────────────────────── */}
      <section>
        <CodeComment text="education.ts — Academic background & coursework" />
        <Education />
      </section>

      <SectionDivider />

      {/* ── experience.ts ───────────────────────── */}
      <section id="experience" className="ide-section">
        <CodeComment text="experience.ts — Professional work history" />
        <Experience />
      </section>

      <SectionDivider />

      {/* ── projects/ ───────────────────────────── */}
      <section id="projects" className="ide-section" style={{ background: "var(--accent-lighter)" }}>
        <CodeComment text="projects/ — Production systems & research" />
        <Projects />
      </section>

      <SectionDivider />

      {/* ── demos/ ──────────────────────────────── */}
      <section id="demos" className="ide-section">
        <CodeComment text="demos/ — Live interactive demonstrations" />
        <AgentDemo />
        <NmtDemo />
        <GitHubDashboard />
      </section>

      <SectionDivider />

      {/* ── skills.ts ───────────────────────────── */}
      <section id="skills" className="ide-section" style={{ background: "var(--accent-lighter)" }}>
        <CodeComment text="skills.ts — Technical stack & tooling" />
        <Skills />
      </section>

      <SectionDivider />

      {/* ── contact.ts ──────────────────────────── */}
      <section id="contact" className="ide-section">
        <CodeComment text="contact.ts — Let's build something together" />
        <Contact />
      </section>
    </main>
  );
}
