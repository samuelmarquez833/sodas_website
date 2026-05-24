"use client";

import { motion } from "framer-motion";

interface HeroSectionProps {
  isActive: boolean;
  activeFlavor: number;
  onFlavorChange: (i: number) => void;
}

const TICKER_TEXT = "● ATLANTIC SODA CO · EST. MMXXIV · CRAFT SODA · BREWED DANGEROUS · ";
const EASE = [0.16, 1, 0.3, 1] as const;

export default function HeroSection({ isActive, activeFlavor }: HeroSectionProps) {
  return (
    <motion.div
      animate={{ y: isActive ? 0 : "-6%" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "relative", width: "100%", height: "100%", background: "#0A0A0A", overflow: "hidden" }}
    >

      {/* ── Ghost text ── */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: 0,
          right: 0,
          transform: "translateY(-45%)",
          zIndex: 1,
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <div
          className="hero-ghost-text"
          style={{
            fontFamily: "var(--font-bebas), sans-serif",
            fontSize: "var(--h-ghost)",
            textAlign: "center",
            width: "100%",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          ATLANTIC
        </div>
      </div>

      {/* ── Marquee ticker ── */}
      <div className="hero-marquee-wrap">
        <div
          className="marquee-track"
          style={{
            display: "inline-flex",
            gap: "40px",
            whiteSpace: "nowrap",
            fontFamily: "var(--font-ibm-plex-mono), monospace",
            fontSize: "var(--h-marquee)",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>{TICKER_TEXT}</span>
          ))}
        </div>
      </div>

      {/* ── Separator ── */}
      <div className="hero-separator" />

      {/* ── Bottom row: NO.01 · Counter ── */}
      <div
        className="hero-bottom-row hero-bottom"
        style={{
          position: "absolute",
          bottom: "8%",
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
          paddingInline: "4vw",
          zIndex: 20,
        }}
      >
        {/* Left — NO.01 + labels */}
        <motion.div
          initial={false}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: isActive ? 0.3 : 0, duration: 0.55, ease: EASE }}
          style={{ minWidth: 0, flex: "1 1 auto" }}
        >
          <div style={{ position: "relative", display: "inline-block" }}>
            <span
              style={{
                position: "absolute",
                top: 3, left: 3,
                fontFamily: "var(--font-bebas), sans-serif",
                fontSize: "var(--h-no01)",
                color: "#FF6B9D",
                opacity: 0.3,
                lineHeight: 1,
                zIndex: -1,
                display: "block",
              }}
            >
              NO.01
            </span>
            <span
              style={{
                fontFamily: "var(--font-bebas), sans-serif",
                fontSize: "var(--h-no01)",
                color: "#FF6B9D",
                lineHeight: 1,
                display: "block",
              }}
            >
              NO.01
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              fontSize: "var(--h-label)",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.4)",
              display: "block",
              marginTop: 4,
              textTransform: "uppercase",
            }}
          >
            ATLANTIC CRAFT SODA
          </span>
          <span
            style={{
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              fontSize: "var(--h-sublabel)",
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.25)",
              display: "block",
              marginTop: 2,
              textTransform: "uppercase",
            }}
          >
            355ML • ALL NATURAL • 4 FLAVORS
          </span>
        </motion.div>

        {/* Right — Counter */}
        <motion.div
          initial={false}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: isActive ? 0.4 : 0, duration: 0.55, ease: EASE }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: "0 0 auto" }}
        >
          <span
            style={{
              fontFamily: "var(--font-bebas), sans-serif",
              fontSize: "var(--h-counter)",
              color: "#FF6B9D",
              lineHeight: 1,
            }}
          >
            0{activeFlavor + 1}
          </span>
          <div style={{ width: "var(--h-divline)", height: "3vh", background: "rgba(255,255,255,0.2)" }} />
          <span
            style={{
              fontFamily: "var(--font-bebas), sans-serif",
              fontSize: "var(--h-counter-sm)",
              color: "rgba(255,255,255,0.2)",
              lineHeight: 1,
            }}
          >
            04
          </span>
        </motion.div>
      </div>


      {/* ── Mobile header — A + ORDER NOW ── */}
      <div
        className="show-mobile-only"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          justifyContent: "space-between",
          alignItems: "center",
          paddingInline: "4vw",
          paddingTop: "2vh",
          zIndex: 50,
          pointerEvents: "auto",
        }}
      >
        <div
          style={{
            width: "7.5vw",
            height: "7.5vw",
            borderRadius: "50%",
            border: "1.5px solid rgba(255,255,255,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "3.8vw", color: "white" }}>
            A
          </span>
        </div>
        <button
          style={{
            background: "#FF6B9D",
            color: "#0A0A0A",
            borderRadius: 999,
            padding: "1.2vw 3vw",
            fontFamily: "var(--font-ibm-plex-mono), monospace",
            fontSize: "2.8vw",
            letterSpacing: "0.08em",
            border: "none",
            cursor: "none",
            flexShrink: 0,
          }}
        >
          ORDER NOW
        </button>
      </div>

    </motion.div>
  );
}
