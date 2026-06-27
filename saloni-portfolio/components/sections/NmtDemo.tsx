"use client";
import { useState, useEffect } from "react";
import { nmtExamples } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";

const PIPELINE_STEPS = ["Input", "Tokenizer", "MarianMT Encoder", "Decoder", "Detokenizer", "Output"];

export default function NmtDemo() {
  const [selected, setSelected] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {
    setActiveStep(-1);
    let i = 0;
    const iv = setInterval(() => {
      setActiveStep(i);
      i++;
      if (i >= PIPELINE_STEPS.length) clearInterval(iv);
    }, 220);
    return () => clearInterval(iv);
  }, [selected]);

  const ex = nmtExamples[selected];

  return (
    <section style={{ padding: "48px 40px 64px", maxWidth: 960 }}>
      <SectionLabel>Research Demo</SectionLabel>
      <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 8 }}>
        Live NMT Translation Demo
      </h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 28 }}>
        Turkish → English neural machine translation using fine-tuned MarianMT. Select a sentence to see the model output.
      </p>

      {/* Sentence selector */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
        {nmtExamples.map((e, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            style={{
              padding: "7px 14px",
              borderRadius: 20,
              border: `1.5px solid ${selected === i ? "var(--accent)" : "var(--border)"}`,
              background: selected === i ? "var(--accent-light)" : "var(--card-bg)",
              color: selected === i ? "var(--accent)" : "var(--text-soft)",
              fontSize: 12,
              fontWeight: selected === i ? 600 : 400,
              cursor: "pointer",
              maxWidth: 200,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {e.turkish}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, alignItems: "start" }}>
        {/* Left panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Translation */}
          <div
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "24px",
              display: "grid",
              gridTemplateColumns: "1fr 40px 1fr",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div>
              <p style={{ fontFamily: "'SF Mono',monospace", fontSize: 10, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, letterSpacing: "0.08em" }}>TR</p>
              <p style={{ fontSize: 16, color: "var(--text-soft)", lineHeight: 1.5 }}>{ex.turkish}</p>
            </div>
            <div style={{ textAlign: "center", fontSize: 20, color: "var(--accent)" }}>→</div>
            <div>
              <p style={{ fontFamily: "'SF Mono',monospace", fontSize: 10, fontWeight: 600, color: "var(--accent)", marginBottom: 8, letterSpacing: "0.08em" }}>EN</p>
              <p style={{ fontSize: 16, color: "var(--accent)", lineHeight: 1.5, fontWeight: 500 }}>{ex.english}</p>
            </div>
          </div>

          {/* Pipeline */}
          <div
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "20px",
            }}
          >
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>Inference pipeline</p>
            <div style={{ display: "flex", alignItems: "center", gap: 0, overflowX: "auto" }}>
              {PIPELINE_STEPS.map((step, i) => (
                <div key={step} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                  <div
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      fontSize: 11,
                      fontWeight: 600,
                      background: activeStep >= i ? "var(--accent)" : "var(--accent-lighter)",
                      color: activeStep >= i ? "#fff" : "var(--text-muted)",
                      border: `1px solid ${activeStep >= i ? "var(--accent)" : "var(--border)"}`,
                      whiteSpace: "nowrap",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {step}
                  </div>
                  {i < PIPELINE_STEPS.length - 1 && (
                    <div style={{ width: 20, height: 1, background: activeStep > i ? "var(--accent)" : "var(--border)", transition: "all 0.25s ease" }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel — metrics */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "20px",
            }}
          >
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>This sentence</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[
                { label: "BLEU", value: ex.bleu.toFixed(1) },
                { label: "chrF", value: ex.chrf.toFixed(1) },
              ].map((m) => (
                <div key={m.label} style={{ textAlign: "center", padding: "12px 8px", background: "var(--accent-lighter)", borderRadius: 10 }}>
                  <p style={{ fontSize: 22, fontWeight: 700, color: "var(--accent)" }}>{m.value}</p>
                  <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{m.label}</p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: 14 }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6 }}>Full test set</p>
              <p style={{ fontSize: 13, color: "var(--text-soft)" }}>68.66 BLEU / <strong style={{ color: "var(--accent)" }}>78.80 chrF</strong></p>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>Training: 12.8K pairs</p>
            </div>
          </div>

          <div
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "16px",
            }}
          >
            <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 10 }}>Model</p>
            {[
              ["Base", "MarianMT (opus-mt-tr-en)"],
              ["Architecture", "Transformer encoder-decoder"],
              ["Training", "16,000 parallel sentences"],
              ["Framework", "HuggingFace Transformers"],
            ].map(([k, v]) => (
              <div key={k} style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{k}: </span>
                <span style={{ fontSize: 11, color: "var(--text-soft)", fontWeight: 500 }}>{v}</span>
              </div>
            ))}
            <div
              style={{
                marginTop: 12,
                padding: "10px",
                background: "var(--accent-lighter)",
                borderRadius: 8,
                fontSize: 11,
                color: "var(--text-muted)",
                borderLeft: "3px solid var(--accent)",
              }}
            >
              Key finding: Direct fine-tuning outperformed gloss-augmented input (p &lt; 0.01)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
