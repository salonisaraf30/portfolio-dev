"use client";
import { motion } from "framer-motion";

interface PipelineFlowProps {
  nodes: string[];
  accent?: string;
}

export default function PipelineFlow({ nodes, accent = "var(--accent)" }: PipelineFlowProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 0,
        padding: "18px 20px",
        background: "var(--card-bg-2)",
        border: "1px solid var(--border)",
        borderRadius: 12,
      }}
    >
      {nodes.map((label, i) => (
        <div key={label} style={{ display: "flex", alignItems: "center" }}>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 8, scale: 0.9 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.4, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              padding: "7px 13px",
              borderRadius: 20,
              border: `1px solid ${accent}`,
              background: `${accent}14`,
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: accent,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                fontWeight: 500,
                color: "var(--text)",
              }}
            >
              {label}
            </span>
          </motion.div>

          {i < nodes.length - 1 && (
            <motion.div
              variants={{
                hidden: { opacity: 0, scaleX: 0 },
                visible: { opacity: 1, scaleX: 1 },
              }}
              transition={{ duration: 0.35, delay: i * 0.12 + 0.15, ease: [0.23, 1, 0.32, 1] }}
              style={{
                position: "relative",
                width: 26,
                height: 1,
                background: "var(--border)",
                margin: "0 6px",
                transformOrigin: "left",
                overflow: "visible",
              }}
            >
              <motion.span
                style={{
                  position: "absolute",
                  top: -2.5,
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: accent,
                }}
                animate={{ left: ["0%", "100%"] }}
                transition={{
                  duration: 1.1,
                  delay: i * 0.15 + 0.6,
                  repeat: Infinity,
                  repeatDelay: nodes.length * 0.15,
                  ease: "linear",
                }}
              />
            </motion.div>
          )}
        </div>
      ))}
    </motion.div>
  );
}
