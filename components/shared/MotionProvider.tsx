"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/** Loads the small DOM animation feature set once and respects prefers-reduced-motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
