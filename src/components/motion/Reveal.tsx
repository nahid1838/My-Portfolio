"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  /** Animate on mount instead of waiting for viewport intersection (use for Hero). */
  immediate?: boolean;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.65,
  y = 26,
  x = 0,
  scale = 1,
  immediate = false,
}: RevealProps) {
  const initial = { opacity: 0, y, x, scale };
  const target = { opacity: 1, y: 0, x: 0, scale: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={{ duration, delay, ease: EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
