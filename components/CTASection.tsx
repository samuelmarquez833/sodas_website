"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";
import { FLAVORS } from "@/lib/flavors";
import { BRAND } from "@/lib/content";
import { fadeUpVariants, noMotion } from "@/lib/animations";

function ConfettiButton({ isActive, reducedMotion }: { isActive: boolean; reducedMotion: boolean | null }) {
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }, [reducedMotion, x, y]);

  const handleMouseLeave = useCallback(() => { setHovered(false); x.set(0); y.set(0); }, [x, y]);

  const fireConfetti = useCallback(async () => {
    const confetti = (await import("canvas-confetti")).default;
    const colors = FLAVORS.map((f) => f.color);
    confetti({ particleCount: 130, spread: 80, origin: { y: 0.6 }, colors, startVelocity: 42, scalar: 1.15, ticks: 200 });
    setTimeout(() => {
      confetti({ particleCount: 60, angle: 60,  spread: 100, origin: { x: 0.1, y: 0.5 }, colors });
      confetti({ particleCount: 60, angle: 120, spread: 100, origin: { x: 0.9, y: 0.5 }, colors });
    }, 180);
  }, []);

  return (
    <motion.button
      className="mag-btn cursor-none"
      data-cursor-hover
      style={{ x: sx, y: sy, fontSize: "clamp(0.9rem, 1.8vw, 2rem)", padding: "clamp(12px, 2vw, 28px) clamp(28px, 4vw, 72px)" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={fireConfetti}
      whileTap={{ scale: 0.94 }}
      variants={reducedMotion ? noMotion : fadeUpVariants}
      initial="hidden"
      animate={isActive ? "visible" : "hidden"}
      custom={0.7}
    >
      <motion.span
        style={{
          position: "absolute", inset: 0, borderRadius: "inherit",
          background: "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.14) 50%, transparent 80%)",
          backgroundSize: "200% 100%",
          backgroundPosition: hovered ? "-200% 0" : "200% 0",
          transition: "background-position 0.7s ease",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>Order Now</span>
    </motion.button>
  );
}

interface CTASectionProps {
  isActive: boolean;
}

export default function CTASection({ isActive }: CTASectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#0A0A0A", overflow: "hidden" }}>



      {/* Center decorative line */}
      <div className="hide-mobile" style={{ position: "absolute", top: "9%", left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.85vw", zIndex: 20, pointerEvents: "none" }}>
        <div style={{ width: "2.8vw", height: "1px", background: "#FF6B9D", opacity: 0.6 }} />
        <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.45rem, 1.2vw, 0.6rem)", letterSpacing: "0.2em", color: "#FF6B9D", opacity: 0.7 }}>
          LAST CALL · ORDER NOW · BREWED DANGEROUS
        </span>
        <div style={{ width: "2.8vw", height: "1px", background: "#FF6B9D", opacity: 0.6 }} />
      </div>

      {/* Full-screen centered content */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 10, pointerEvents: "none", textAlign: "center", paddingInline: "5vw" }}>

        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0}
          style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.55rem, 1.2vw, 1.2rem)", letterSpacing: "0.3em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: "1.1vw" }}
        >
          Ready to drink?
        </motion.div>

        <motion.h2
          variants={prefersReduced ? noMotion : {
            hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 } },
          }}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(2rem, 8vw, 16rem)", lineHeight: 0.88, letterSpacing: "-0.02em", color: "#FFFFFF", WebkitTextStroke: "1px rgba(255,255,255,0.1)", marginBottom: "1.1vw" }}
        >
          {BRAND.ctaHeadline}
        </motion.h2>

        <motion.p
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0.4}
          style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.7rem, 1.2vw, 1.2rem)", letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", marginBottom: "2.5vw" }}
        >
          {BRAND.ctaSubline}
        </motion.p>

        <div style={{ pointerEvents: "auto" }}>
          <ConfettiButton isActive={isActive} reducedMotion={prefersReduced} />
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: "absolute", bottom: "4%", left: "4vw", right: "4vw", display: "flex", justifyContent: "space-between", zIndex: 20, pointerEvents: "none" }}>
        <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.45rem, 1vw, 0.6rem)", color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em" }}>ATLANTIC SODA CO.</span>
        <span className="hide-mobile" style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.45rem, 1vw, 0.6rem)", color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em" }}>© 2024 · ALL RIGHTS RESERVED</span>
      </div>

      {/* Corner glow blobs */}
      {FLAVORS.map((flavor, i) => {
        const positions = [{ left: "5%", top: "5%" }, { right: "5%", top: "5%" }, { left: "5%", bottom: "5%" }, { right: "5%", bottom: "5%" }];
        return (
          <motion.div key={flavor.id} className="glow-blob" initial={{ opacity: 0 }} animate={isActive ? { opacity: 0.12 } : { opacity: 0 }} transition={{ delay: 0.1 * i, duration: 0.8 }}
            style={{ ...positions[i], width: "25vw", height: "25vw", backgroundColor: flavor.color }} />
        );
      })}
    </div>
  );
}
