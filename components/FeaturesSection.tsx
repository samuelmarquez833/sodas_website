"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FLAVORS, FEATURE_STATS } from "@/lib/flavors";
import { BRAND } from "@/lib/content";
import { popVariants, fadeUpVariants, noMotion } from "@/lib/animations";

const BADGE_POSITIONS = [
  { left: "5%",  top: "40%" },
  { left: "70%", top: "34%" },
  { left: "74%", top: "58%" },
  { left: "58%", top: "76%" },
  { left: "5%",  top: "64%" },
];

interface FeaturesSectionProps {
  isActive: boolean;
  activeFlavor: number;
}

function DesktopBadge({ stat, sub, index, color, isActive, reducedMotion }: {
  stat: string; sub: string; index: number; color: string; isActive: boolean; reducedMotion: boolean | null;
}) {
  return (
    <motion.div
      variants={reducedMotion ? noMotion : popVariants}
      initial="hidden"
      animate={isActive ? "visible" : "hidden"}
      custom={index}
      style={{
        position: "absolute",
        ...BADGE_POSITIONS[index],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "clamp(2px, 0.4vw, 6px)",
        padding: "clamp(6px, 1.1vw, 16px) clamp(8px, 1.4vw, 20px)",
        borderRadius: "clamp(6px, 0.85vw, 12px)",
        background: "#F2EDE4",
        border: "none",
        boxShadow: `max(2px, 0.2vw) max(2px, 0.2vw) 0px ${color}`,
        minWidth: "clamp(60px, 8.5vw, 130px)",
        zIndex: 20,
      }}
    >
      <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(1rem, 3.5vw, 4rem)", color, lineHeight: 1 }}>
        {stat}
      </span>
      <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.45rem, 0.55vw, 0.65rem)", letterSpacing: "0.18em", color: "#0A0A0A", opacity: 0.55, textTransform: "uppercase" }}>
        {sub}
      </span>
    </motion.div>
  );
}

export default function FeaturesSection({ isActive, activeFlavor }: FeaturesSectionProps) {
  const prefersReduced = useReducedMotion();
  const flavor = FLAVORS[activeFlavor];

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: `radial-gradient(ellipse at center, ${flavor.color}18 0%, #0A0A0A 60%)`, overflow: "hidden" }}>

      {/* Decorative center line */}
      <div style={{ position: "absolute", top: "8%", left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "clamp(6px, 0.85vw, 12px)", zIndex: 20, pointerEvents: "none", paddingInline: "4vw" }}>
        <div style={{ width: "clamp(15px, 2vw, 40px)", height: "1px", background: flavor.color }} />
        <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.45rem, 1.5vw, 0.6rem)", letterSpacing: "0.2em", color: flavor.color, textAlign: "center" }}>
          NO. 0{activeFlavor + 1} · BUILT DIFFERENT · BREWED DANGEROUS
        </span>
        <div style={{ width: "clamp(15px, 2vw, 40px)", height: "1px", background: flavor.color }} />
      </div>

      {/* Decorative separator */}
      <div style={{ position: "absolute", bottom: "18%", left: "4vw", right: "4vw", height: "1px", background: "rgba(255,255,255,0.06)", zIndex: 5, pointerEvents: "none" }} />

      {/* Section label + flavor name */}
      <div
        className="features-title-block"
        style={{ position: "absolute", top: "12%", left: "50%", transform: "translateX(-50%)", textAlign: "center", zIndex: 20, pointerEvents: "none", width: "100%" }}
      >
        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0}
          style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.55rem, 0.65vw, 0.8rem)", letterSpacing: "0.25em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}
        >
          {BRAND.featuresHeadline}
        </motion.div>

        <motion.div key={activeFlavor} initial={{ opacity: 0, y: 12 }} animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: 0.5 }}>
          <h2 style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(2rem, 8vw, 9rem)", color: flavor.color, lineHeight: 0.9, letterSpacing: "-0.01em", textShadow: `0 0 2.8vw ${flavor.color}40` }}>
            {flavor.name}
          </h2>
          <div style={{ width: "3.5vw", height: "max(2px, 0.22vw)", background: flavor.color, borderRadius: "0.15vw", margin: "0.55vw auto 0" }} />
        </motion.div>
      </div>

      {/* Feature badges — desktop: absolute positions, mobile: grid */}
      {isMobile ? (
        <div style={{
          position: "absolute",
          bottom: "15%",
          left: "4vw",
          right: "4vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          zIndex: 20,
        }}>
          {FEATURE_STATS.map((stat, i) => (
            <motion.div
              key={i}
              variants={prefersReduced ? noMotion : popVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
              custom={i}
              style={{
                position: "relative",
                width: "100%",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                padding: "10px 16px",
                borderRadius: 999,
                background: "#F2EDE4",
                boxShadow: `2px 2px 0px ${flavor.color}`,
              }}
            >
              <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(1.5rem, 4vw, 2rem)", color: flavor.color, lineHeight: 1 }}>
                {stat.label}
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.5rem, 1.5vw, 0.6rem)", letterSpacing: "0.12em", color: "#0A0A0A", opacity: 0.55, textTransform: "uppercase" }}>
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>
      ) : (
        FEATURE_STATS.map((stat, i) => (
          <DesktopBadge key={i} stat={stat.label} sub={stat.sub} index={i} color={flavor.color} isActive={isActive} reducedMotion={prefersReduced} />
        ))
      )}

      {/* Ambient glow */}
      <div className="glow-blob" style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "40vw", height: "40vw", backgroundColor: flavor.color, opacity: 0.08 }} />
    </div>
  );
}
