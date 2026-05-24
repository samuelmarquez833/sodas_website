"use client";

import { createContext, useContext, useState, useRef, type ReactNode } from "react";

interface SodaContextType {
  activeSection: number;
  setActiveSection: (s: number) => void;
  activeFlavor: number;
  setActiveFlavor: (f: number) => void;
  quantity: number;
  setQuantity: (q: number) => void;
  snapContainerRef: React.RefObject<HTMLDivElement>;
  // Populated by page.tsx once GSAP is ready; Navbar and dots call this
  goToSectionRef: React.MutableRefObject<(index: number) => void>;
}

const SodaContext = createContext<SodaContextType>({
  activeSection: 0,
  setActiveSection: () => {},
  activeFlavor: 0,
  setActiveFlavor: () => {},
  quantity: 1,
  setQuantity: () => {},
  snapContainerRef: { current: null },
  goToSectionRef: { current: () => {} },
});

export function SodaProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState(0);
  const [activeFlavor, setActiveFlavor]   = useState(0);
  const [quantity, setQuantity]           = useState(1);
  const snapContainerRef                  = useRef<HTMLDivElement>(null);
  const goToSectionRef                    = useRef<(index: number) => void>(() => {});

  return (
    <SodaContext.Provider
      value={{
        activeSection, setActiveSection,
        activeFlavor,  setActiveFlavor,
        quantity,      setQuantity,
        snapContainerRef,
        goToSectionRef,
      }}
    >
      {children}
    </SodaContext.Provider>
  );
}

export function useSoda() {
  return useContext(SodaContext);
}
