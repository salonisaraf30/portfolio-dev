"use client";
import { useEffect, useRef, useState } from "react";
import { personalInfo, heroDescription, skills, domainFocus } from "@/lib/data";

type Line =
  | { type: "cmd"; text: string }
  | { type: "out"; text: string; color?: string };

const SCRIPT: Line[] = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: `${personalInfo.name}` },
  { type: "out", text: personalInfo.title, color: "var(--text-soft)" },

  { type: "cmd", text: "cat mission.txt" },
  { type: "out", text: heroDescription, color: "var(--text-soft)" },

  { type: "cmd", text: "ls domains/" },
  ...domainFocus.map((d): Line => ({ type: "out", text: `  ${d.title}`, color: "var(--accent)" })),

  { type: "cmd", text: "ls skills/ --top" },
  ...skills.slice(0, 3).map((s): Line => ({
    type: "out",
    text: `  ${s.category}: ${s.items.slice(0, 4).join(", ")}...`,
    color: "var(--text-soft)",
  })),

  { type: "cmd", text: "status --check" },
  { type: "out", text: "open_to_work: true", color: "var(--accent)" },
  { type: "out", text: `location: ${personalInfo.location}`, color: "var(--text-soft)" },
];

export default function Terminal() {
  const [visible, setVisible] = useState(0);
  const [typedCmd, setTypedCmd] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visible >= SCRIPT.length) return;
    const line = SCRIPT[visible];

    if (line.type === "cmd") {
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setTypedCmd(line.text.slice(0, i));
        if (i >= line.text.length) {
          clearInterval(iv);
          setTimeout(() => {
            setVisible(v => v + 1);
            setTypedCmd("");
          }, 220);
        }
      }, 28);
      return () => clearInterval(iv);
    } else {
      const t = setTimeout(() => setVisible(v => v + 1), 90);
      return () => clearTimeout(t);
    }
  }, [visible]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [visible, typedCmd]);

  const done = visible >= SCRIPT.length;

  return (
    <div style={{
      border: "1px solid var(--border)",
      borderRadius: 14,
      background: "var(--card-bg)",
      overflow: "hidden",
      maxWidth: 760,
      boxShadow: "var(--shadow-sm)",
    }}>
      {/* Titlebar */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 14px",
        borderBottom: "1px solid var(--border)",
        background: "var(--card-bg-2)",
      }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F56" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#27C93F" }} />
        <span style={{
          marginLeft: 10,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--text-muted)",
        }}>
          saloni@portfolio — zsh
        </span>
      </div>

      {/* Body */}
      <div
        ref={scrollRef}
        style={{
          height: 340,
          overflowY: "auto",
          padding: "16px 18px",
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          lineHeight: 1.8,
        }}
      >
        {SCRIPT.slice(0, visible).map((line, i) =>
          line.type === "cmd" ? (
            <div key={i} style={{ color: "var(--text)" }}>
              <span style={{ color: "var(--accent)" }}>❯ </span>
              {line.text}
            </div>
          ) : (
            <div key={i} style={{ color: line.color ?? "var(--text)", whiteSpace: "pre-wrap" }}>
              {line.text}
            </div>
          )
        )}

        {!done && SCRIPT[visible]?.type === "cmd" && (
          <div style={{ color: "var(--text)" }}>
            <span style={{ color: "var(--accent)" }}>❯ </span>
            {typedCmd}
            <span className="cursor-blink" />
          </div>
        )}

        {done && (
          <div style={{ color: "var(--text)" }}>
            <span style={{ color: "var(--accent)" }}>❯ </span>
            <span className="cursor-blink" />
          </div>
        )}
      </div>
    </div>
  );
}
