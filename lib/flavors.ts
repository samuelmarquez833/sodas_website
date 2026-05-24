export interface Flavor {
  id: string;
  name: string;
  tagline: string;
  color: string;
  emissive: string;
  tintOpacity: number;
  pills: { emoji: string; label: string }[];
}

export const FLAVORS: Flavor[] = [
  {
    id: "sweet-poison",
    name: "SWEET POISON",
    tagline: "Too good to be safe",
    color: "#00E5FF",
    emissive: "#00E5FF",
    tintOpacity: 0.1,
    pills: [
      { emoji: "🍬", label: "Cane Sugar" },
      { emoji: "⚡", label: "Caffeine" },
      { emoji: "🌊", label: "Zero guilt" },
    ],
  },
  {
    id: "tropical-depress",
    name: "TROPICAL DEPRESS",
    tagline: "Paradise in a can",
    color: "#C6FF00",
    emissive: "#C6FF00",
    tintOpacity: 0.1,
    pills: [
      { emoji: "🌴", label: "Tropical" },
      { emoji: "😔", label: "Sad but tasty" },
      { emoji: "🍋", label: "Real citrus" },
    ],
  },
  {
    id: "drunk-sailor",
    name: "DRUNK SAILOR",
    tagline: "Lost at sea, found in flavor",
    color: "#7C4DFF",
    emissive: "#7C4DFF",
    tintOpacity: 0.12,
    pills: [
      { emoji: "⚓", label: "Sea salt" },
      { emoji: "🍺", label: "Bold" },
      { emoji: "🌊", label: "Smooth finish" },
    ],
  },
  {
    id: "electric-smurf",
    name: "ELECTRIC SMURF",
    tagline: "Shockingly delicious",
    color: "#FF1744",
    emissive: "#FF1744",
    tintOpacity: 0.1,
    pills: [
      { emoji: "⚡", label: "Electric" },
      { emoji: "🔵", label: "Blue raspberry" },
      { emoji: "🎉", label: "Dangerously fun" },
    ],
  },
];

export const FEATURE_STATS = [
  { label: "0 CAL", sub: "zero calories" },
  { label: "0 SUGAR", sub: "sugar free" },
  { label: "100%", sub: "natural flavors" },
  { label: "FULLY", sub: "carbonated" },
  { label: "NO", sub: "artificial colors" },
];
