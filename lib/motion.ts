"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Shared motion presets (v6).
 * Every preset collapses to a near-instant no-op when the user
 * prefers reduced motion, so pages never need their own guards.
 */
export function useMotionPresets() {
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  const reveal = (delay = 0) =>
    reduce
      ? { initial: { y: "0%", opacity: 1 }, animate: { y: "0%", opacity: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { y: "105%", opacity: 0 },
          animate: { y: "0%", opacity: 1 },
          transition: { duration: 0.75, delay, ease: "easeOut" as const },
        };

  const rule = (delay = 0) =>
    reduce
      ? { initial: { scaleX: 1 }, animate: { scaleX: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { scaleX: 0, originX: 0 },
          animate: { scaleX: 1 },
          transition: { duration: 0.7, delay, ease: "easeOut" as const },
        };

  const scrollFadeUp = (delay = 0) =>
    reduce
      ? { initial: { opacity: 1 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.01 } }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  return { fadeUp, reveal, rule, scrollFadeUp, reduce };
}
