/**
 * Core Website Color System (Single Source of Truth)
 * --------------------------------------------------
 * Change any color or gradient here to update the entire website theme.
 */
export const APP_COLORS = {
  // Brand Palette (matched to Jronix Purple-Magenta-Gold logo)
  primary: "#a855f7",       // Vibrant Purple
  secondary: "#ec4899",     // Neon Magenta / Pink
  tertiary: "#f59e0b",      // Warm Amber / Gold
  highlight: "#fbbf24",     // Bright Gold

  // Gradients
  primaryGradient: "linear-gradient(135deg, #9333ea 0%, #ec4899 52%, #f59e0b 100%)",
  primaryGradientHover: "linear-gradient(135deg, #7e22ce 0%, #db2777 52%, #d97706 100%)",
  textGradient: "linear-gradient(90deg, #c084fc 0%, #ec4899 52%, #fbbf24 100%)",

  // Glows & Borders
  primaryGlow: "rgba(168, 85, 247, 0.36)",
  secondaryGlow: "rgba(236, 72, 153, 0.30)",
  tertiaryGlow: "rgba(245, 158, 11, 0.28)",
  borderGlow: "rgba(236, 72, 153, 0.50)",
  borderSubtle: "rgba(168, 85, 247, 0.25)",

  // Backgrounds & Surfaces
  bgBase: "#070312",
  bgDeep: "#0e0620",
  surfaceCard: "rgba(17, 9, 34, 0.88)",
  surfaceCardAlt: "rgba(24, 12, 46, 0.82)",
  surfaceGlass: "rgba(13, 7, 26, 0.85)",

  // Typography
  textPrimary: "#ffffff",
  textSecondary: "#e9d8fd",
  textMuted: "#b9a4d3",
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
