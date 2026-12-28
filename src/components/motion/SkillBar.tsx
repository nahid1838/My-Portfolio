"use client";

import { motion } from "motion/react";

export default function SkillBar({
  pct,
  delay = 0,
}: {
  pct: number;
  delay?: number;
}) {
  return (
    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: pct / 100 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: 1.15,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full w-full origin-left rounded-full bg-gradient-to-r from-brand to-amber-400"
      />
    </div>
  );
}
