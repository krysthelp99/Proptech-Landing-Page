"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroAnimationProps {
  onComplete: () => void;
}

const curtainColors = [
  "bg-blue-200",
  "bg-blue-400",
  "bg-blue-600",
  "bg-blue-800",
  "bg-blue-950",
];

const letters = ["B", "N", "S", "C"];

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<"curtain" | "splash" | "transition" | "complete">("curtain");

  useEffect(() => {
    // Phase 1: Curtain falls (stagger 0.1s each, 5 columns = 0.5s + 0.6s animation = ~1.1s)
    const curtainTimer = setTimeout(() => {
      setPhase("splash");
    }, 1200);

    // Phase 2: Splash screen shows logo for a moment
    const splashTimer = setTimeout(() => {
      setPhase("transition");
    }, 2400);

    // Phase 3: Transition complete
    const transitionTimer = setTimeout(() => {
      setPhase("complete");
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(curtainTimer);
      clearTimeout(splashTimer);
      clearTimeout(transitionTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "complete" && (
        <motion.div
          className="fixed inset-0 z-[100]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Phase 1: Falling Curtain */}
          <div className="absolute inset-0 flex">
            {curtainColors.map((color, index) => (
              <motion.div
                key={color}
                className={`h-full w-1/5 ${color}`}
                initial={{ y: "0%" }}
                animate={{ y: phase === "curtain" ? "0%" : "100%" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.76, 0, 0.24, 1],
                }}
              />
            ))}
          </div>

          {/* Phase 2 & 3: Splash Screen with Logo */}
          <motion.div
            className="absolute inset-0 bg-background flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase !== "curtain" ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {phase === "splash" && (
              <div className="flex">
                {letters.map((letter, index) => (
                  <motion.span
                    key={letter}
                    className="text-7xl sm:text-8xl md:text-9xl font-bold tracking-tight text-foreground"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            )}

            {phase === "transition" && (
              <motion.div
                layoutId="bnsc-logo"
                className="text-7xl sm:text-8xl md:text-9xl font-bold tracking-tight text-foreground"
                initial={{ scale: 1 }}
                animate={{
                  scale: 0.25,
                  x: "-40vw",
                  y: "-45vh",
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                BNSC
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
