"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Drifts its children as they cross the screen. `distance` is how many pixels
 * they sit from their natural position at the edges of the viewport: positive
 * moves faster than the page, negative slower.
 */
export default function Parallax({
  distance,
  className,
  children,
}: {
  distance: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const travel = useReducedMotion() ? 0 : distance;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [travel, -travel]);

  // The outer element stays still so that measuring it isn't affected by `y`.
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="size-full">
        {children}
      </motion.div>
    </div>
  );
}
