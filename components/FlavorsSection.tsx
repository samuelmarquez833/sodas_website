"use client";

import { FLAVORS } from "@/lib/flavors";
import { BRAND } from "@/lib/content";

const GRID_SCREEN_X = [14.9, 38.5, 61.5, 85.1];

interface FlavorsSectionProps {
  isActive: boolean;
  activeFlavor: number;
  onFlavorSelect: (i: number) => void;
}

export default function FlavorsSection({ activeFlavor, onFlavorSelect }: FlavorsSectionProps) {
  return (
    <div
      className="flavors-section"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#0A0A0A",
        backgroundImage: "url('/flavors-bg.png')",
        backgroundSize: "105% auto",
        backgroundPosition: "center bottom",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* Dark overlay */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,10,0.6)", zIndex: 1, pointerEvents: "none" }} />

      {/* Top gradient */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "25%", background: "linear-gradient(to bottom, rgba(10,10,10,0.85) 0%, transparent 100%)", zIndex: 6, pointerEvents: "none" }} />

      {/* Section header */}
      <div style={{ position: "absolute", top: "5%", left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 10, pointerEvents: "none" }}>
        <div style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.6rem, 3vw, 0.7rem)", letterSpacing: "0.25em", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", marginBottom: "0.4vw" }}>
          04 flavors
        </div>
        <h2 style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(1.8rem, 8vw, 3.5rem)", lineHeight: 0.9, letterSpacing: "-0.01em", color: "#FFFFFF" }}>
          {BRAND.flavorsHeadline}
        </h2>
      </div>

      {/* Invisible click zones */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        {FLAVORS.map((flavor, i) => (
          <button
            key={flavor.id}
            onClick={() => onFlavorSelect(i)}
            className="cursor-none"
            data-cursor-hover
            aria-label={`Select ${flavor.name}`}
            style={{ position: "absolute", left: `${GRID_SCREEN_X[i]}%`, top: "50%", transform: "translate(-50%, -50%)", width: "14%", height: "60%", background: "transparent", border: "none", cursor: "none" }}
          />
        ))}
      </div>

      {/* Pedestal scene — tablet/mobile only, CSS controls visibility */}
      <div className="flavors-mobile-scene">
        {/* Spotlight cone */}
        <div style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "52%",
          background: "linear-gradient(to bottom, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.025) 55%, transparent 100%)",
          clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
        }} />
        {/* Pedestal cylinder */}
        <div style={{
          position: "absolute",
          bottom: "22%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "40vw",
          height: "15vw",
          borderRadius: "50%",
          background: "radial-gradient(ellipse at 38% 28%, #5e5e5e 0%, #252525 100%)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.85), inset 0 1px 6px rgba(255,255,255,0.07)",
        }} />
        {/* Pedestal glow */}
        <div style={{
          position: "absolute",
          bottom: "19%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "55vw",
          height: "12vw",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)",
          filter: "blur(10px)",
        }} />
        {/* Flavor label */}
        <div style={{
          position: "absolute",
          bottom: "40%",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1vw",
        }}>
          <span style={{
            fontFamily: "var(--font-ibm-plex-mono), monospace",
            fontSize: "clamp(0.55rem, 3vw, 0.9rem)",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.2)",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}>
            THE ORIGINAL
          </span>
          <span style={{
            fontFamily: "var(--font-bebas), sans-serif",
            fontSize: "clamp(2rem, 10vw, 4rem)",
            letterSpacing: "0.05em",
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}>
            {FLAVORS[activeFlavor].name}
          </span>
        </div>
        {/* Flavor dots — below pedestal, mobile only */}
        <div style={{
          position: "absolute",
          bottom: "8%",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          alignItems: "center",
        }}>
          {FLAVORS.map((flavor, i) => (
            <button
              key={flavor.id}
              onClick={() => onFlavorSelect(i)}
              aria-label={`Select ${flavor.name}`}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: flavor.color,
                border: "none",
                cursor: "none",
                outline: i === activeFlavor ? "2px solid white" : "none",
                outlineOffset: 3,
                opacity: i === activeFlavor ? 1 : 0.45,
                transition: "opacity 0.2s ease",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Flavor dots + names — desktop only */}
      <div className="hide-mobile" style={{ position: "absolute", bottom: "5%", left: 0, right: 0, display: "flex", justifyContent: "space-around", paddingInline: "6vw", zIndex: 10, pointerEvents: "none" }}>
        {FLAVORS.map((flavor, i) => (
          <div key={flavor.id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                width:  i === activeFlavor ? "0.85vw" : "0.55vw",
                height: i === activeFlavor ? "0.85vw" : "0.55vw",
                borderRadius: "50%",
                backgroundColor: flavor.color,
                boxShadow: i === activeFlavor ? `0 0 1.1vw ${flavor.color}` : "none",
                transition: "all 0.3s ease",
                opacity: i === activeFlavor ? 1 : 0.45,
              }}
            />
            <div style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.55vw", letterSpacing: "0.15em", color: "#FFFFFF", opacity: i === activeFlavor ? 0.8 : 0.35, marginTop: "0.4vw", textAlign: "center", textTransform: "uppercase" }}>
              {flavor.name.split(" ")[0].toUpperCase()}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
