/**
 * Design tokens from DESIGN.md section 1. Tailwind reads these as
 * paper.* and night.* colors, and the Open Graph images use them directly.
 */

/** Page A: light hiring page */
export const paper = {
  bg: "#FAFAF7",
  surface: "#FFFFFF",
  "muted-surface": "#F1F1EE",
  border: "#E7E5E0",
  "border-strong": "#D4D4D0",
  ink: "#111111",
  text: "#18181B",
  "text-muted": "#52525B",
  "text-faint": "#71717A",
  accent: "#1E40AF",
  success: "#16A34A",
} as const;

/** Page B: dark founder page */
export const night = {
  bg: "#0C0D0F",
  surface: "#141518",
  "surface-2": "#17181B",
  border: "#27272A",
  divider: "#1F2023",
  text: "#ECEAE5",
  "text-muted": "#A1A1AA",
  "text-faint": "#71717A",
  amber: "#F2B544",
  "amber-surface": "#1C1A14",
  "on-amber": "#0C0D0F",
} as const;
