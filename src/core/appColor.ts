/**
 * Core Website Color System (Single Source of Truth)
 * --------------------------------------------------
 * Change any color or gradient here to update the entire website theme.
 */
export const APP_COLORS = {
  // Clean Neon Cyan Studio Palette (No Yellow, No Pink, No Purple, No Heavy Glow)
  primary: "#06b6d4",       // Neon Cyan Accent
  secondary: "#22d3ee",     // Bright Cyan
  tertiary: "#0ea5e9",      // Electric Sky
  highlight: "#22d3ee",     // Highlight Cyan

  // Clean Gradients (Neon Cyan)
  primaryGradient: "linear-gradient(135deg, #06b6d4 0%, #0ea5e9 55%, #22d3ee 100%)",
  primaryGradientHover: "linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)",
  textGradient: "linear-gradient(90deg, #ffffff 0%, #22d3ee 100%)",

  // Clean Matte Borders (No Glow)
  primaryGlow: "rgba(0, 0, 0, 0)",
  secondaryGlow: "rgba(0, 0, 0, 0)",
  tertiaryGlow: "rgba(0, 0, 0, 0)",
  borderGlow: "rgba(255, 255, 255, 0.22)",
  borderSubtle: "rgba(255, 255, 255, 0.1)",

  // Backgrounds & Surfaces
  bgBase: "#09090b",
  bgDeep: "#111114",
  surfaceCard: "#141418",
  surfaceCardAlt: "#18181b",
  surfaceGlass: "rgba(17, 17, 20, 0.92)",

  // Typography
  textPrimary: "#ffffff",
  textSecondary: "#e4e4e7",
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
