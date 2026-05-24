"use client";

interface Props {
  activeSection: number;
  onNavigate: (i: number) => void;
}

const NAV_ITEMS = [
  { label: "FLAVORS",  section: 1 },
  { label: "FEATURES", section: 2 },
  { label: "SHOP",     section: 3 },
  { label: "CTA",      section: 4 },
];

export default function SectionTopNav({ activeSection, onNavigate }: Props) {
  if (activeSection === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "3%",
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingInline: "4vw",
        pointerEvents: "none",
      }}
    >
      {/* Brand — hidden on mobile */}
      <span
        className="hide-mobile"
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "0.6rem",
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        ● ATLANTIC SODA CO · EST. MMXXIV
      </span>

      {/* Nav links */}
      <div
        style={{
          display: "flex",
          gap: "clamp(12px, 2.5vw, 28px)",
          pointerEvents: "auto",
        }}
      >
        {NAV_ITEMS.map(({ label, section }) => (
          <button
            key={section}
            onClick={() => onNavigate(section)}
            className="cursor-none"
            data-cursor-hover
            style={{
              background: "none",
              border: "none",
              padding: 0,
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              fontSize: "clamp(0.48rem, 1.1vw, 0.6rem)",
              letterSpacing: "0.18em",
              color:
                activeSection === section
                  ? "rgba(255,255,255,0.85)"
                  : "rgba(255,255,255,0.35)",
              cursor: "none",
              transition: "color 0.2s ease",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
