"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FLAVORS } from "@/lib/flavors";
import { BRAND } from "@/lib/content";
import { fadeUpVariants, noMotion } from "@/lib/animations";

interface PurchaseSectionProps {
  isActive: boolean;
  activeFlavor: number;
  onFlavorChange: (i: number) => void;
  quantity: number;
  onQuantityChange: (q: number) => void;
}

const PACK_OPTIONS = [
  { qty: "1×",  label: "SINGLE",    price: "$3.99",  badge: null,   packIdx: 0 },
  { qty: "4×",  label: "TASTER",    price: "$14.36", badge: "-10%", packIdx: 1 },
  { qty: "12×", label: "HOUSE",     price: "$39.90", badge: "-16%", packIdx: 2 },
  { qty: "24×", label: "DANGEROUS", price: "$73.81", badge: "-23%", packIdx: 3 },
] as const;

export default function PurchaseSection({ isActive, activeFlavor, onFlavorChange, quantity, onQuantityChange }: PurchaseSectionProps) {
  const prefersReduced = useReducedMotion();
  const flavor = FLAVORS[activeFlavor];
  const [packMode, setPackMode] = useState(false);
  const [activePackIdx, setActivePackIdx] = useState(0);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const price = packMode ? BRAND.price.pack : BRAND.price.single;
  const priceLabel = packMode ? BRAND.price.packLabel : BRAND.price.singleLabel;
  const priceNum = parseFloat(price.replace("$", "")) || 0;
  const total = (priceNum * quantity).toFixed(2);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: `radial-gradient(ellipse at 70% 50%, ${flavor.color}18 0%, #0A0A0A 60%)`, overflow: "hidden" }}>

      {/* Center decorative line */}
      <div style={{ position: "absolute", top: "9%", left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(6px, 0.85vw, 12px)", zIndex: 20, pointerEvents: "none" }}>
        <div className="hide-mobile" style={{ width: "2.8vw", height: "1px", background: flavor.color, opacity: 0.6 }} />
        <span className="hide-mobile" style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.4rem, 1.5vw, 0.6rem)", letterSpacing: "0.2em", color: flavor.color, opacity: 0.7 }}>
          NO. 0{activeFlavor + 1} · ORDER YOURS · CRAFT SODA
        </span>
        <div className="hide-mobile" style={{ width: "2.8vw", height: "1px", background: flavor.color, opacity: 0.6 }} />
      </div>

      {/* Separator */}
      <div className="hide-mobile" style={{ position: "absolute", top: "14%", left: "4vw", right: "4vw", height: "1px", background: "rgba(255,255,255,0.06)", zIndex: 5, pointerEvents: "none" }} />

      {/* Decorative background number */}
      <div style={{ position: "absolute", bottom: "-5%", right: "-5%", zIndex: 0, pointerEvents: "none", userSelect: "none", fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(8rem, 35vw, 35vw)", color: "rgba(255,255,255,0.03)", lineHeight: 1 }}>
        0{activeFlavor + 1}
      </div>

      {/* Left content */}
      <div
        className="purchase-left"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: isMobile ? "100%" : "55%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: isMobile ? "flex-start" : "center",
          paddingLeft: isMobile ? "5vw" : "8vw",
          paddingRight: isMobile ? "5vw" : "2vw",
          paddingTop: isMobile ? "80px" : undefined,
          zIndex: 10,
          overflowY: isMobile ? "auto" : undefined,
        }}
      >
        {/* Flavor label */}
        <motion.div
          key={`label-${activeFlavor}`}
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.55vw", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.55rem, 1vw, 1rem)", letterSpacing: "0.25em", color: flavor.color, textTransform: "uppercase", marginBottom: "0.7vw", textShadow: `0 0 1.4vw ${flavor.color}60` }}
        >
          <div style={{ width: "0.55vw", height: "0.55vw", borderRadius: "50%", background: flavor.color, flexShrink: 0 }} />
          {`0${activeFlavor + 1} — ${flavor.id.replace(/-/g, " ")}`}
        </motion.div>

        {/* Flavor name */}
        <div style={{ overflow: "visible", marginBottom: "0.4vw" }}>
          <motion.div
            key={`name-${activeFlavor}`}
            initial={{ clipPath: "inset(100% 0 0 0)", y: 20 }}
            animate={isActive ? { clipPath: "inset(0% 0 0 0)", y: 0 } : { clipPath: "inset(100% 0 0 0)", y: 20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: "relative", display: "inline-block" }}
          >
            <span style={{ position: "absolute", top: 3, left: 3, fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(2rem, 6vw, 9rem)", color: flavor.color, opacity: 0.5, lineHeight: 0.9, zIndex: -1, display: "block", pointerEvents: "none" }}>{flavor.name}</span>
            <span style={{ position: "absolute", top: 6, left: 6, fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(2rem, 6vw, 9rem)", color: "#000", opacity: 0.4, lineHeight: 0.9, zIndex: -1, display: "block", pointerEvents: "none" }}>{flavor.name}</span>
            <h2 style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(2rem, 6vw, 9rem)", color: flavor.color, lineHeight: 0.9, margin: 0, letterSpacing: "-0.01em" }}>
              {flavor.name}
            </h2>
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          key={`tagline-${activeFlavor}`}
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 0.5 } : { opacity: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(0.75rem, 1.2vw, 1.2rem)", fontStyle: "italic", color: "#FFFFFF", marginBottom: "1.25vw" }}
        >
          &ldquo;{flavor.tagline}&rdquo;
        </motion.p>

        {/* Pack selector grid */}
        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0.25}
          style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: isMobile ? "8px" : "0.55vw", marginBottom: "1.25vw" }}
        >
          {PACK_OPTIONS.map((opt, i) => {
            const active = i === activePackIdx;
            return (
              <button
                key={opt.qty}
                className="cursor-none"
                data-cursor-hover
                onClick={() => { setActivePackIdx(i); if (i === 0) setPackMode(false); if (i === 2) setPackMode(true); }}
                style={{ position: "relative", background: active ? "#F2EDE4" : "rgba(255,255,255,0.05)", border: active ? "none" : "1px solid rgba(255,255,255,0.1)", borderRadius: "clamp(6px, 0.85vw, 12px)", padding: isMobile ? "10px 12px" : "0.85vw", cursor: "none", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.2vw", transition: "background 0.2s, border 0.2s" }}
              >
                {opt.badge && (
                  <span style={{ position: "absolute", top: "-6px", right: "-6px", background: "#FF3366", color: "#FFFFFF", borderRadius: "999px", fontSize: "clamp(0.45rem, 0.55vw, 0.65rem)", padding: "2px 6px", fontFamily: "var(--font-ibm-plex-mono), monospace" }}>
                    {opt.badge}
                  </span>
                )}
                <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(1rem, 2vw, 2.5rem)", color: active ? "#0A0A0A" : "#FFFFFF", lineHeight: 1 }}>{opt.qty}</span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.5rem, 0.8vw, 0.9rem)", letterSpacing: "0.15em", color: active ? "rgba(10,10,10,0.6)" : "rgba(255,255,255,0.6)" }}>{opt.label}</span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.7rem, 1vw, 1.1rem)", color: active ? "#0A0A0A" : flavor.color }}>{opt.price}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Price display */}
        <motion.div
          key={`price-${activeFlavor}-${packMode}`}
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.4 }}
          style={{ display: "flex", alignItems: "baseline", gap: "0.28vw", marginBottom: "1vw" }}
        >
          <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(2.5rem, 6vw, 8rem)", color: "#FFFFFF", lineHeight: 1, letterSpacing: "-0.02em" }}>
            <span style={{ fontSize: "40%", color: "rgba(255,255,255,0.5)" }}>{price.slice(0, 1)}</span>
            {price.slice(1)}
          </span>
          <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.5rem, 0.7vw, 0.85rem)", color: "rgba(255,255,255,0.35)", marginLeft: "0.55vw" }}>/ {priceLabel}</span>
        </motion.div>

        {/* Quantity + Total */}
        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0.5}
          style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", gap: isMobile ? "12px" : undefined, marginBottom: "1.25vw" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.85vw" }}>
            <button className="qty-btn cursor-none" data-cursor-hover onClick={() => onQuantityChange(Math.max(1, quantity - 1))} style={{ borderRadius: "0.55vw" }}>−</button>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.85rem, 1.1vw, 1.4rem)", fontWeight: 700, color: "#FFFFFF", minWidth: "1.65vw", textAlign: "center" }}>{quantity}</span>
            <button className="qty-btn cursor-none" data-cursor-hover onClick={() => onQuantityChange(quantity + 1)} style={{ borderRadius: "0.55vw" }}>+</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: isMobile ? "flex-start" : "flex-end", gap: "0.14vw" }}>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.5rem, 0.6vw, 0.75rem)", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em" }}>TOTAL</span>
            <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(1.2rem, 1.5vw, 2rem)", color: flavor.color, lineHeight: 1 }}>${total}</span>
          </div>
        </motion.div>

        {/* Add to Cart */}
        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0.65}
          style={{ marginBottom: "1vw" }}
        >
          <button
            className="cursor-none"
            data-cursor-hover
            style={{ background: flavor.color, color: "#0A0A0A", borderRadius: "999px", padding: isMobile ? "clamp(14px, 2vw, 22px) clamp(32px, 4vw, 60px)" : "clamp(14px, 2vw, 22px) clamp(32px, 4vw, 60px)", fontFamily: "var(--font-bebas), sans-serif", fontSize: "clamp(1rem, 1.8vw, 2rem)", letterSpacing: "0.1em", border: "none", display: "flex", alignItems: "center", gap: "0.85vw", cursor: "none", width: "fit-content" }}
          >
            ADD TO CART <span>→</span>
          </button>
        </motion.div>

        {/* Guarantees */}
        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0.75}
          style={{ display: "flex", flexWrap: "wrap", flexDirection: isMobile ? "column" : "row", gap: isMobile ? "4px" : "1.4vw", marginBottom: "1.4vw" }}
        >
          {["✓ Free shipping over $30", "★ Ships in 24 hours", "$ Refund guarantee"].map((item) => (
            <span key={item} style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.55rem, 0.9vw, 0.9rem)", color: "rgba(255,255,255,0.4)" }}>{item}</span>
          ))}
        </motion.div>

        {/* Flavor selector */}
        <motion.div
          variants={prefersReduced ? noMotion : fadeUpVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          custom={0.85}
          style={{ display: "flex", alignItems: "center", gap: "0.85vw", marginBottom: isMobile ? "24px" : 0 }}
        >
          <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.6rem, 1vw, 1rem)", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>FLAVOR —</span>
          <div style={{ display: "flex", gap: "0.55vw", alignItems: "center" }}>
            {FLAVORS.map((f, i) => (
              <button
                key={f.id}
                onClick={() => onFlavorChange(i)}
                className="cursor-none"
                data-cursor-hover
                style={{ width: "clamp(20px, 5vw, 28px)", height: "clamp(20px, 5vw, 28px)", borderRadius: "50%", backgroundColor: f.color, border: i === activeFlavor ? "2px solid rgba(255,255,255,0.7)" : "2px solid transparent", transform: i === activeFlavor ? "scale(1.2)" : "scale(1)", transition: "transform 0.25s ease, border-color 0.25s ease", boxShadow: i === activeFlavor ? `0 0 0.85vw ${f.color}90` : "none", cursor: "none", flexShrink: 0 }}
                aria-label={`Switch to ${f.name}`}
              />
            ))}
          </div>
          <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.6rem, 1vw, 1rem)", color: flavor.color, letterSpacing: "0.1em" }}>
            {flavor.name.toUpperCase()}
          </span>
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{ position: "absolute", bottom: "6%", left: "4vw", right: "4vw", display: "flex", justifyContent: "space-between", zIndex: 20, pointerEvents: "none" }}>
        <span className="hide-mobile" style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.5rem, 0.8vw, 0.9rem)", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em" }}>SHOP / ORDER</span>
        <span className="hide-mobile" style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "clamp(0.5rem, 0.8vw, 0.9rem)", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em" }}>SHIPPED IN 24H · FREE OVER $30</span>
      </div>

      {/* Glow blob */}
      <div className="glow-blob" style={{ right: "10%", top: "30%", width: "35vw", height: "35vw", backgroundColor: flavor.color, opacity: 0.1 }} />
    </div>
  );
}
