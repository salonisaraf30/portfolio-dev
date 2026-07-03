import Hero from "@/components/sections/Hero";
import ImpactStats from "@/components/sections/ImpactStats";
import DomainFocus from "@/components/sections/DomainFocus";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Reveal from "@/components/ui/Reveal";

function Divider() {
  return (
    <div
      style={{
        height: 1,
        background: "var(--border-light)",
        maxWidth: 1100,
        margin: "0 auto",
      }}
    />
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <Divider />

      <Reveal id="expertise" style={{ background: "var(--card-bg-2)" }}>
        <DomainFocus />
      </Reveal>

      <Divider />

      <Reveal id="experience">
        <Experience />
      </Reveal>

      <Divider />

      <Reveal style={{ background: "var(--card-bg-2)" }}>
        <Education />
      </Reveal>

      <Divider />

      <Reveal>
        <ImpactStats />
      </Reveal>

      <Divider />

      <Reveal id="projects" style={{ background: "var(--card-bg-2)" }}>
        <Projects />
      </Reveal>

      <Divider />

      <Reveal id="skills" style={{ background: "var(--card-bg-2)" }}>
        <Skills />
      </Reveal>

      <Divider />

      <Reveal id="contact">
        <Contact />
      </Reveal>
    </>
  );
}
