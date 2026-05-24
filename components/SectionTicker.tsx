"use client";

interface Props {
  activeSection: number;
}

export default function SectionTicker({ activeSection }: Props) {
  if (activeSection === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "5%",
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingInline: "8vw",
        pointerEvents: "none",
      }}
    >
      <span
        className="hide-mobile"
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "clamp(0.6rem, 1.2vw, 0.8rem)",
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.3)",
        }}
      >
        ● ATLANTIC SODA CO · EST. MMXXIV
      </span>

      <span
        className="hide-mobile"
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "clamp(0.6rem, 1.2vw, 0.8rem)",
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.3)",
        }}
      >
        NO.01 · 355ML · ALWAYS COLD
      </span>
    </div>
  );
}
