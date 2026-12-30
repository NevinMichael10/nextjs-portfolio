"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const WORDS = ["amazing", "stunning", "fantastic", "attractive"] as const;
const INTERVAL_MS = 2000;

const RotatingWord = () => {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => setIndex((previous) => (previous + 1) % WORDS.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <>
      <span className="sr-only">{WORDS[0]}</span>
      <span aria-hidden="true" className="relative inline-flex">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={index}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ type: "tween", duration: 0.3 }}
            className="inline-block font-medium text-signal-ink"
          >
            {WORDS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
};

export default RotatingWord;
