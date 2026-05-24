"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BRAND } from "@/lib/content";
import { loaderLetterVariants, loaderCurtainVariants, noMotion } from "@/lib/animations";

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [phase, setPhase] = useState<"typing" | "exiting" | "done">("typing");
  const prefersReduced = useReducedMotion();
  const letters = BRAND.loaderText.split("");

  useEffect(() => {
    const typeDuration = letters.length * 70 + 600;
    const t1 = setTimeout(() => setPhase("exiting"), typeDuration);
    const t2 = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, typeDuration + 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [letters.length, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="loader-root"
          variants={prefersReduced ? noMotion : loaderCurtainVariants}
          initial="initial"
          animate={phase === "exiting" ? "exit" : "initial"}
          exit="exit"
        >
          {/* Logo text */}
          <motion.div
            style={{ display: "flex", alignItems: "center", gap: 0 }}
            initial="hidden"
            animate="visible"
          >
            {letters.map((char, i) => (
              <motion.span
                key={i}
                variants={prefersReduced ? noMotion : loaderLetterVariants}
                custom={i}
                style={{
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "clamp(1.8rem, 5vw, 4rem)",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#FF8FAB",
                  display: "inline-block",
                }}
              >
                {char}
              </motion.span>
            ))}
            {/* Blinking cursor */}
            <motion.span
              style={{
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: "clamp(1.8rem, 5vw, 4rem)",
                fontWeight: 700,
                color: "#FF8FAB",
                opacity: phase === "exiting" ? 0 : 1,
              }}
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
            >
              _
            </motion.span>
          </motion.div>

          {/* Version tag */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 0.8 }}
            style={{
              position: "absolute",
              bottom: "32px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "#FF8FAB",
              textTransform: "uppercase",
            }}
          >
            Craft Soda — 2025
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
