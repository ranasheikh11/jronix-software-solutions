/**
 * Core Website Color System (Single Source of Truth)
 * --------------------------------------------------
 * Change any color or gradient here to update the entire website theme.
 */
export const APP_COLORS = {
  // Jronix Logo Gradient Palette (Electric Violet -> Magenta -> Sunset Orange, No Blue, No Yellow, No Fuzzy Glow)
  primary: "#ec4899",       // Logo Magenta
  secondary: "#8b5cf6",     // Logo Electric Violet
  tertiary: "#ff7a00",      // Logo Sunset Orange
  highlight: "#ff7a00",     // Highlight Orange

  // Exact Jronix Logo Gradients
  primaryGradient: "linear-gradient(135deg, #7c3aed 0%, #ec4899 55%, #ff7a00 100%)",
  primaryGradientHover: "linear-gradient(135deg, #6d28d9 0%, #db2777 55%, #ea580c 100%)",
  textGradient: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)",

  // Crisp Outlines (No Fuzzy Glow)
  primaryGlow: "rgba(0, 0, 0, 0)",
  secondaryGlow: "rgba(0, 0, 0, 0)",
  tertiaryGlow: "rgba(0, 0, 0, 0)",
  borderGlow: "rgba(255, 122, 0, 0.48)",
  borderSubtle: "rgba(236, 72, 153, 0.28)",

  // Backgrounds & Surfaces (Clean Dark Obsidian matching Logo)
  bgBase: "#09090b",
  bgDeep: "#111114",
  surfaceCard: "#141418",
  surfaceCardAlt: "#18181c",
  surfaceGlass: "rgba(17, 17, 20, 0.92)",

  // Typography
  textPrimary: "#ffffff",
  textSecondary: "#f4f4f5",
  textMuted: "#a1a1aa",
} as const;

/**
 * Syncs APP_COLORS into CSS custom properties on :root so all CSS rules
 * and components using var(--primary-accent) / var(--primary-gradient) stay in sync.
 */
export function applyAppColors(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement.style;
  root.setProperty("--background", APP_COLORS.bgBase);
  root.setProperty("--foreground", APP_COLORS.textPrimary);
  root.setProperty("--card", APP_COLORS.bgDeep);
  root.setProperty("--primary", APP_COLORS.primary);
  root.setProperty("--accent", APP_COLORS.secondary);
  root.setProperty("--ring", APP_COLORS.primary);
  root.setProperty("--border", APP_COLORS.borderSubtle);
  root.setProperty("--primary-accent", APP_COLORS.primary);
  root.setProperty("--secondary-accent", APP_COLORS.secondary);
  root.setProperty("--tertiary-accent", APP_COLORS.tertiary);
  root.setProperty("--primary-accent-glow", APP_COLORS.primaryGlow);
  root.setProperty("--primary-gradient", APP_COLORS.primaryGradient);
  root.setProperty("--primary-gradient-hover", APP_COLORS.primaryGradientHover);
  root.setProperty("--text-gradient", APP_COLORS.textGradient);
  root.setProperty("--app-bg-base", APP_COLORS.bgBase);
  root.setProperty("--app-surface-card", APP_COLORS.surfaceCard);
  root.setProperty("--app-border-glow", APP_COLORS.borderGlow);
}
