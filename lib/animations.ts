import type { Variants, Transition } from "framer-motion";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT_CIRC = [0.85, 0, 0.15, 1] as const;
export const EASE_BACK = [0.34, 1.56, 0.64, 1] as const;

export const SPRING_SNAP: Transition = { type: "spring", stiffness: 500, damping: 30 };
export const SPRING_SOFT: Transition = { type: "spring", stiffness: 200, damping: 28 };
export const SPRING_ELASTIC: Transition = { type: "spring", stiffness: 300, damping: 18 };

// Navbar slide
export const navbarVariants: Variants = {
  visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: EASE_OUT_EXPO } },
  hidden: { y: -80, opacity: 0, transition: { duration: 0.3, ease: EASE_IN_OUT_CIRC } },
};

// Page loader
export const loaderLetterVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { delay: i * 0.07, duration: 0.45, ease: EASE_OUT_EXPO },
  }),
};

export const loaderCurtainVariants: Variants = {
  initial: { scaleY: 1, transformOrigin: "top" },
  exit: {
    scaleY: 0, transformOrigin: "top",
    transition: { duration: 0.75, ease: EASE_IN_OUT_CIRC, delay: 0.15 },
  },
};

// Text reveal word by word
export const wordClipVariants: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)", y: 24 },
  visible: (i: number) => ({
    clipPath: "inset(0% 0 0 0)", y: 0,
    transition: { delay: i * 0.09, duration: 0.65, ease: EASE_OUT_EXPO },
  }),
};

// Generic fade up
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { delay, duration: 0.55, ease: EASE_OUT_EXPO },
  }),
};

// Stagger container
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};

// Scale pop (for pills/badges)
export const popVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i: number) => ({
    opacity: 1, scale: 1,
    transition: { delay: i * 0.1, ...SPRING_ELASTIC },
  }),
};

// Slide from right
export const slideRightVariants: Variants = {
  hidden: { x: "100%", opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
  exit: { x: "100%", opacity: 0, transition: { duration: 0.4, ease: EASE_IN_OUT_CIRC } },
};

// Slide from left
export const slideLeftVariants: Variants = {
  hidden: { x: "-100%", opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
  exit: { x: "-100%", opacity: 0, transition: { duration: 0.4, ease: EASE_IN_OUT_CIRC } },
};

// Reduced motion fallback
export const noMotion: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

// 3D helpers (not Framer variants — for Three.js useFrame)
export function expDecay(a: number, b: number, decay: number, dt: number): number {
  return b + (a - b) * Math.exp(-decay * dt);
}

export function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}
