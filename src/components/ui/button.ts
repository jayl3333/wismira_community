// Coinbase-style shared button styling system (DESIGN.coinbase.md §4).
// One source of truth for every CTA: consistent capsule geometry
// (rounded-full), weight 600, hover shift, and a visible focus-visible ring.
// Keeps the single-accent rule and removes per-component style drift.

export type CBVariant = "primary" | "secondary" | "ghost" | "white" | "whiteOutline";
export type CBSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 " +
  "rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-px";

const VARIANTS: Record<CBVariant, string> = {
  // Solid blue — primary brand CTA (#0052FF)
  primary: "bg-blue-500 text-white hover:bg-blue-600 focus-visible:ring-blue-500",
  // Cool-gray secondary (Coinbase #EEF0F3)
  secondary: "bg-[#EEF0F3] text-[#0A0B0D] hover:bg-[#DEE1E7] focus-visible:ring-blue-500",
  // Blue outline ghost
  ghost:
    "border border-blue-500 text-blue-500 bg-transparent hover:bg-[#F5F8FF] focus-visible:ring-blue-500",
  // White solid — for dark / video hero backgrounds
  white: "bg-white text-gray-900 hover:bg-white/90 focus-visible:ring-white",
  // White outline — for dark / video hero backgrounds
  whiteOutline:
    "border border-white/40 bg-transparent text-white hover:bg-white/10 hover:border-white/60 focus-visible:ring-white",
};

const SIZES: Record<CBSize, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-6 py-2.5 text-[14px]",
  lg: "px-8 py-3.5 text-[15px]",
};

/** Returns the className string for a Coinbase-style button. */
export function cbBtn(variant: CBVariant = "primary", size: CBSize = "md"): string {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]}`;
}
