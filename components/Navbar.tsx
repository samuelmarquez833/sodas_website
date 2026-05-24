"use client";

import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/content";
import { useSoda } from "./SodaContext";

export default function Navbar() {
  const { goToSectionRef, activeSection } = useSoda();

  const scrollTo = (i: number) => goToSectionRef.current(i);

  return (
    <AnimatePresence>
      {activeSection === 0 && (
        <motion.nav
          className="hide-mobile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "auto",
            paddingTop: "clamp(12px, 2.2vh, 28px)",
            paddingBottom: "0.8vh",
            zIndex: 500,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            paddingInline: "4vw",
            pointerEvents: "none",
          }}
        >
          {/* ── Logo izquierda ── */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.7vw", pointerEvents: "auto" }}>
            <div
              style={{
                width: "var(--nav-logo-size)",
                height: "var(--nav-logo-size)",
                borderRadius: "50%",
                border: "1.5px solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "var(--nav-logo-a)", color: "white" }}>
                A
              </span>
            </div>
            <span
              className="hide-tablet"
              style={{
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: "var(--nav-link-fs)",
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              ATLANTIC SODA CO.
            </span>
          </div>

          {/* ── Pill centro ── */}
          <div
            className="hide-tablet"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 0,
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 999,
              padding: "0.5vh 0.7vw 0.5vh 1vw",
              pointerEvents: "auto",
            }}
          >
            {/* Logo del pill */}
            <button
              onClick={() => scrollTo(0)}
              className="cursor-none"
              data-cursor-hover
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6vw",
                marginRight: "1.4vw",
                background: "none",
                border: "none",
                cursor: "none",
              }}
            >
              <div
                style={{
                  width: "var(--nav-pill-sz)",
                  height: "var(--nav-pill-sz)",
                  borderRadius: "50%",
                  border: "1.5px solid rgba(255,255,255,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "var(--nav-pill-a)", color: "white" }}>
                  A
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "var(--nav-link-fs)",
                  letterSpacing: "0.12em",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                ATLANTIC
              </span>
            </button>

            {/* Links */}
            <div className="nav-links" style={{ display: "flex", gap: "0.3vw" }}>
              {NAV_LINKS.map((link, i) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(i + 1)}
                  className="cursor-none"
                  data-cursor-hover
                  style={{
                    fontFamily: "var(--font-ibm-plex-mono), monospace",
                    fontSize: "var(--nav-link-fs)",
                    color: "rgba(255,255,255,0.45)",
                    padding: "0.4vh 0.85vw",
                    borderRadius: 999,
                    background: "none",
                    border: "none",
                    letterSpacing: "0.08em",
                    cursor: "none",
                    transition: "color 0.2s, background 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.9)";
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.45)";
                    (e.currentTarget as HTMLButtonElement).style.background = "none";
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Order Now */}
            <button
              onClick={() => scrollTo(3)}
              className="cursor-none"
              data-cursor-hover
              style={{
                marginLeft: "0.85vw",
                padding: "0.45vh 1.25vw",
                borderRadius: 999,
                border: "none",
                background: "#FF6B9D",
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: "var(--nav-link-fs)",
                color: "#0A0A0A",
                letterSpacing: "0.08em",
                fontWeight: 600,
                cursor: "none",
              }}
            >
              Order Now
            </button>
          </div>

          {/* ── EST. 2024 + ORDER NOW derecha ── */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.1vw", pointerEvents: "auto" }}>
            <span
              className="hide-tablet"
              style={{
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: "var(--nav-muted-fs)",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              EST. 2024
            </span>
            <button
              className="cursor-none"
              data-cursor-hover
              style={{
                background: "#FF6B9D",
                color: "#0A0A0A",
                borderRadius: 999,
                padding: "0.5vh 1.4vw",
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: "var(--nav-btn-fs)",
                letterSpacing: "0.12em",
                border: "none",
                cursor: "none",
              }}
            >
              ORDER NOW
            </button>

          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
