"use client";

import { useEffect, useRef } from "react";
import { FLAVORS } from "@/lib/flavors";

const SECTION_COLORS: Record<number, string> = {
  0: FLAVORS[0].color,
  1: "#0A0A0A",
  2: FLAVORS[0].color,
  3: FLAVORS[0].color,
  4: "#0A0A0A",
};

interface CustomCursorProps {
  activeSection: number;
  activeFlavor: number;
}

export default function CustomCursor({ activeSection, activeFlavor }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const trail = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move);

    const tick = () => {
      trail.current.x += (pos.current.x - trail.current.x) * 0.14;
      trail.current.y += (pos.current.y - trail.current.y) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.left = `${pos.current.x}px`;
        dotRef.current.style.top = `${pos.current.y}px`;
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${trail.current.x}px`;
        trailRef.current.style.top = `${trail.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Determine cursor color: in flavor sections, use the active flavor's color
  const color =
    activeSection >= 1 && activeSection <= 3
      ? FLAVORS[activeFlavor].color
      : SECTION_COLORS[activeSection] ?? "#0A0A0A";

  return (
    <>
      {/* Trail (larger, follows with lag) */}
      <div
        ref={trailRef}
        className="cursor"
        style={{
          backgroundColor: color,
          opacity: 0.25,
          width: 32,
          height: 32,
          mixBlendMode: "multiply",
        }}
      />
      {/* Main cursor dot */}
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ backgroundColor: color }}
      />
    </>
  );
}
