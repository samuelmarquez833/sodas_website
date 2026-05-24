"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { FLAVORS } from "@/lib/flavors";
import { SECTION_COUNT } from "@/lib/content";
import { SodaProvider, useSoda } from "@/components/SodaContext";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

// SSR-safe dynamic imports
const PageLoader   = dynamic(() => import("@/components/PageLoader"),   { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const Scene3D      = dynamic(() => import("@/components/Scene3D"),      { ssr: false });
const Navbar       = dynamic(() => import("@/components/Navbar"),       { ssr: false });

import HeroSection     from "@/components/HeroSection";
import FlavorsSection  from "@/components/FlavorsSection";
import FeaturesSection from "@/components/FeaturesSection";
import PurchaseSection from "@/components/PurchaseSection";
import CTASection      from "@/components/CTASection";

// ─── Can position tiers ──────────────────────────────────────────────────────
// Top-left corner of the can-wrapper. Center = (x + half-width, y + half-height).

type CanPos = { x: string; y: string };

// >1200px — 34vw can
const CAN_DESKTOP: CanPos[] = [
  { x: "35vw", y: "24vh" },   // hero     — slightly left of center
  { x: "50vw", y: "27vh" },   // flavors  — right
  { x: "38vw", y: "23vh" },   // features — center
  { x: "60vw", y: "27vh" },   // purchase — far right
  { x: "37vw", y: "58vh" },   // CTA      — centered, low
];

// 768–1200px — 34vw can, pulled in from the extremes
const CAN_TABLET: CanPos[] = [
  { x: "31vw", y: "24vh" },   // hero
  { x: "44vw", y: "27vh" },   // flavors
  { x: "33vw", y: "23vh" },   // features
  { x: "53vw", y: "27vh" },   // purchase
  { x: "33vw", y: "55vh" },   // CTA
];

// <768px — 46vw can, centered: 50vw - 23vw = 27vw
const CAN_MOBILE: CanPos[] = [
  { x: "29vw", y: "18vh" },   // hero (slight offset for label room)
  { x: "27vw", y: "14vh" },   // flavors
  { x: "27vw", y: "14vh" },   // features
  { x: "27vw", y: "14vh" },   // purchase
  { x: "27vw", y: "48vh" },   // CTA
];

function getCanPositions(): CanPos[] {
  if (typeof window === "undefined") return CAN_DESKTOP;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w <= 768) {
    // Compute y so can lands exactly on top of the pedestal in FlavorsSection.
    // Pedestal: bottom 22% of viewport, height = 15vw.
    // snap-wrap inset = 1.25vw on mobile (border frame).
    const canH       = 0.46 * w;
    const snapInset  = 0.0125 * w;
    const pedBottom  = 0.22 * h;          // distance from bottom of viewport
    const pedH       = 0.15 * w;
    const pedTop     = h - snapInset - pedBottom - pedH;
    const flavorsY   = Math.max(0, pedTop - canH);
    const flavorsYvh = (flavorsY / h * 100).toFixed(1);
    return [
      { x: "27vw", y: "18vh" },          // hero
      { x: "27vw", y: `${flavorsYvh}vh` }, // flavors — lands on pedestal
      { x: "27vw", y: "12vh" },           // features
      { x: "27vw", y: "12vh" },           // purchase
      { x: "27vw", y: "48vh" },           // CTA
    ];
  }
  if (w <= 1200) return CAN_TABLET;
  return CAN_DESKTOP;
}

// ─── Inner component ─────────────────────────────────────────────────────────
function SiteInner() {
  const {
    activeSection,
    setActiveSection,
    activeFlavor,
    setActiveFlavor,
    quantity,
    setQuantity,
    snapContainerRef,
    goToSectionRef,
  } = useSoda();

  const [loaded, setLoaded]  = useState(false);
  const sectionRefs          = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRawRef         = useRef(0);
  const prefersReduced       = useReducedMotion();

  const handleLoaderComplete = useCallback(() => setLoaded(true), []);

  // Thin wrapper — always calls the latest goToSection via ref
  const scrollToSection = useCallback(
    (i: number) => goToSectionRef.current(i),
    [goToSectionRef]
  );

  // ── Resize → re-snap can to current section ─────────────────────────────
  useEffect(() => {
    if (!loaded) return;
    const reposition = () => {
      const idx = Math.min(Math.round(scrollRawRef.current), SECTION_COUNT - 1);
      gsap.set(".can-wrapper", getCanPositions()[idx]);
    };
    const ro = new ResizeObserver(reposition);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [loaded]);

  // ── Initial can position ─────────────────────────────────────────────────
  useGSAP(() => {
    if (!loaded) return;
    gsap.set(".can-wrapper", getCanPositions()[0]);

    const goToSection = (index: number) => {
      if (index < 0 || index >= SECTION_COUNT) return;
      snapContainerRef.current?.scrollTo({
        top: index * window.innerHeight,
        behavior: "smooth",
      });
    };

    goToSectionRef.current = goToSection;
    return () => { goToSectionRef.current = () => {}; };
  }, [loaded, goToSectionRef]);

  // ── Real-time can tracking via scroll progress ────────────────────────────
  useEffect(() => {
    const container = snapContainerRef.current;
    if (!container || !loaded) return;

    const lerp = (a: string, b: string, t: number) => {
      const unit = a.replace(/[\d.]+/, "");
      return `${parseFloat(a) + (parseFloat(b) - parseFloat(a)) * t}${unit}`;
    };

    const onScroll = () => {
      const raw      = container.scrollTop / window.innerHeight;
      const fromIdx  = Math.min(Math.floor(raw), SECTION_COUNT - 1);
      const toIdx    = Math.min(Math.ceil(raw),  SECTION_COUNT - 1);
      const t        = raw - fromIdx;
      const positions = getCanPositions();

      gsap.set(".can-wrapper", {
        x: lerp(positions[fromIdx].x, positions[toIdx].x, t),
        y: lerp(positions[fromIdx].y, positions[toIdx].y, t),
      });

      scrollRawRef.current = raw;
      setActiveSection(Math.round(raw));
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [loaded, snapContainerRef, setActiveSection]);

  // ── Keyboard navigation ───────────────────────────────────────────────────
  useEffect(() => {
    if (!loaded) return;
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", " ", "PageDown"].includes(e.key)) {
        e.preventDefault();
        scrollToSection(Math.min(activeSection + 1, SECTION_COUNT - 1));
      }
      if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        scrollToSection(Math.max(activeSection - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [loaded, activeSection, scrollToSection]);

  return (
    <>
      {/* Page loader */}
      {!loaded && <PageLoader onComplete={handleLoaderComplete} />}

      {/* Custom cursor */}
      {loaded && (
        <CustomCursor activeSection={activeSection} activeFlavor={activeFlavor} />
      )}

      {/* Can wrapper — GSAP drives position via transform */}
      {loaded && (
        <div className="can-wrapper">
          <Scene3D
            activeFlavor={activeFlavor}
            reducedMotion={prefersReduced ?? false}
            activeSection={activeSection}
            scrollRawRef={scrollRawRef}
          />
        </div>
      )}

      {/* Floating navbar */}
      {loaded && <Navbar />}



      {/* Section nav dots */}
      {loaded && (
        <div
          className="sec-dots-wrap"
          style={{
            position: "fixed",
            right: "1.5vw",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 400,
            display: "flex",
            flexDirection: "column",
            gap: "0.7vw",
          }}
        >
          {Array.from({ length: SECTION_COUNT }).map((_, i) => {
            const color =
              i >= 1 && i <= 3 ? FLAVORS[activeFlavor].color : "#FFFFFF";
            return (
              <button
                key={i}
                onClick={() => scrollToSection(i)}
                className="sec-dot cursor-none"
                data-cursor-hover
                style={{
                  backgroundColor: i === activeSection ? color : `${color}40`,
                  width:  i === activeSection ? "0.55vw" : "0.35vw",
                  height: i === activeSection ? "0.55vw" : "0.35vw",
                  boxShadow: i === activeSection ? `0 0 0.55vw ${color}80` : "none",
                  border: "none",
                }}
                aria-label={`Go to section ${i + 1}`}
              />
            );
          })}
        </div>
      )}

      {/* Sections — stacked, scroll is controlled entirely by GSAP */}
      {loaded && (
        <div ref={snapContainerRef} className="snap-wrap main-container">
          <div
            ref={(el) => { sectionRefs.current[0] = el; }}
            className="snap-sec"
            data-section="0"
            style={{ zIndex: activeSection === 0 ? 1 : 0 }}
          >
            <HeroSection
              isActive={activeSection === 0}
              activeFlavor={activeFlavor}
              onFlavorChange={setActiveFlavor}
            />
          </div>

          <div
            ref={(el) => { sectionRefs.current[1] = el; }}
            className="snap-sec"
            data-section="1"
            style={{ zIndex: activeSection === 1 ? 1 : 0 }}
          >
            <FlavorsSection
              isActive={activeSection === 1}
              activeFlavor={activeFlavor}
              onFlavorSelect={(i) => {
                setActiveFlavor(i);
                setTimeout(() => scrollToSection(2), 300);
              }}
            />
          </div>

          <div
            ref={(el) => { sectionRefs.current[2] = el; }}
            className="snap-sec"
            data-section="2"
            style={{ zIndex: activeSection === 2 ? 1 : 0 }}
          >
            <FeaturesSection
              isActive={activeSection === 2}
              activeFlavor={activeFlavor}
            />
          </div>

          <div
            ref={(el) => { sectionRefs.current[3] = el; }}
            className="snap-sec"
            data-section="3"
            style={{ zIndex: activeSection === 3 ? 1 : 0 }}
          >
            <PurchaseSection
              isActive={activeSection === 3}
              activeFlavor={activeFlavor}
              onFlavorChange={setActiveFlavor}
              quantity={quantity}
              onQuantityChange={setQuantity}
            />
          </div>

          <div
            ref={(el) => { sectionRefs.current[4] = el; }}
            className="snap-sec"
            data-section="4"
            style={{ zIndex: activeSection === 4 ? 1 : 0 }}
          >
            <CTASection isActive={activeSection === 4} />
          </div>
        </div>
      )}
    </>
  );
}

// ─── Root ────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <SodaProvider>
      <SiteInner />
    </SodaProvider>
  );
}
