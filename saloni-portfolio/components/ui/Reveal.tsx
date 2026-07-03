"use client";
import { motion } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
  style,
  id,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.section>
  );
}
