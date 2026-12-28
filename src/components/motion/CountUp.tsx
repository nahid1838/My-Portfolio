"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  motion,
} from "motion/react";

export default function CountUp({
  value,
  suffix = "",
  duration = 1.0,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const count = useMotionValue(shouldReduceMotion ? value : 0);
  const display = useTransform(
    count,
    (latest) => `${Math.round(latest).toLocaleString("en-US")}${suffix}`,
  );

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, shouldReduceMotion, count, value, duration]);

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
    </span>
  );
}
