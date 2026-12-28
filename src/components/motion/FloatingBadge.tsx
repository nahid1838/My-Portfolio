"use client";

import { motion } from "motion/react";

export default function FloatingBadge({
  children,
  className,
  delay = 0,
  duration = 4.6,
  drift = 7,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  drift?: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.84, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <motion.span
        animate={{ y: [0, -drift, 0] }}
        transition={{
          duration,
          delay: delay + 0.3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center gap-1.5"
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
