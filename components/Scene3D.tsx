"use client";

import { useRef, useEffect } from "react";

interface Scene3DProps {
  activeFlavor: number;
  reducedMotion: boolean;
  activeSection: number;
  scrollRawRef: React.MutableRefObject<number>;
}

export default function Scene3D({ scrollRawRef }: Scene3DProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const tick = () => {
      const el = imgRef.current;
      if (el) {
        const raw = scrollRawRef.current;
        const tiltProgress = Math.max(0, Math.min(1, raw - 3));
        el.style.transform = `rotate(${tiltProgress * 90}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [scrollRawRef]);

  return (
    <img
      ref={imgRef}
      src="/can.png"
      alt="Atlantic Soda can"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        display: "block",
        transformOrigin: "center center",
      }}
    />
  );
}
