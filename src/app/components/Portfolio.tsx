import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  Layers,
  Box,
  Smartphone,
  Globe,
  Code2,
  Sparkles,
  ExternalLink,
  Eye,
  LayoutGrid,
  Monitor,
  CheckCircle2,
  X,
  ChevronRight,
  ShieldCheck,
  Zap,
  Rocket
} from "lucide-react";
import { useNavigate } from "react-router";
import apiClient from "../../api/client";
import { APP_COLORS } from "../../core/appColor";

// Normalize category names so variations like "WEB" and "Web" or "wordpress" merge seamlessly
export function normalizeCategory(cat?: string): string {
  if (!cat) return "Other";
  const c = cat.trim().toLowerCase();
  if (c.includes("web")) return "Web";
  if (c.includes("app") || c.includes("mobile")) return "Mobile App";
  if (c.includes("wordpress") || c.includes("cms")) return "WordPress & CMS";
  if (c.includes("design") || c.includes("ui") || c.includes("ux")) return "UI/UX Design";
  return cat.trim();
}

export const categoryMeta: Record<string, { color: string; glow: string; icon: any; label: string }> = {
  All: {
    color: "#ff7a00",
    glow: "rgba(255, 255, 255, 0.14)",
    icon: Sparkles,
    label: "All Works",
  },
  Web: {
    color: "#34d399",
    glow: "rgba(52, 211, 153, 0.25)",
    icon: Globe,
    label: "Web Platforms",
  },
  "Mobile App": {
    color: "#e4e4e7",
    glow: "rgba(167, 139, 250, 0.25)",
    icon: Smartphone,
    label: "Mobile Apps",
  },
  "WordPress & CMS": {
    color: "#ec4899",
    glow: "rgba(96, 165, 250, 0.25)",
    icon: Layers,
    label: "WordPress & CMS",
  },
  "UI/UX Design": {
    color: "#ff7a00",
    glow: "rgba(244, 114, 182, 0.25)",
    icon: Box,
    label: "UI/UX Design",
  },
  default: {
    color: "#ff7a00",
    glow: "rgba(255, 255, 255, 0.14)",
    icon: Code2,
    label: "Custom Software",
  },
};

export function getCategoryMeta(cat?: string) {
  const norm = normalizeCategory(cat);
  return categoryMeta[norm] || categoryMeta.default;
}

export function cleanLiveUrl(url?: string): string {
  if (!url) return "";
  let clean = url.replace(/^#+/, "").trim();
  if (!clean || clean === "#" || clean.toLowerCase() === "null") return "";
  if (!clean.startsWith("http://") && !clean.startsWith("https://")) {
    clean = "https://" + clean;
  }
  return clean;
}

function extractHostname(url?: string, fallback: string = "jronix.agency"): string {
  try {
    const cleaned = cleanLiveUrl(url);
    if (!cleaned) return fallback;
    const u = new URL(cleaned);
    return u.hostname.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// QUICK VIEW MODAL
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export function ProjectQuickViewModal({
  project,
  onClose,
  onViewCaseStudy
}: {
  project: any;
  onClose: () => void;
  onViewCaseStudy: (id: string) => void;
}) {
  const [selectedImg, setSelectedImg] = useState<string>(project?.image || "");
  const meta = getCategoryMeta(project?.category);
  const liveUrl = cleanLiveUrl(project?.link);
  const appStore = cleanLiveUrl(project?.appStoreLink);
  const playStore = cleanLiveUrl(project?.playStoreLink || (project?.link?.includes("play.google") ? project?.link : ""));
  const gallery = [project?.image, ...(project?.gallery || [])].filter(Boolean);

  useEffect(() => {
    if (project?.image) setSelectedImg(project.image);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-pink-500/20 shadow-2xl my-8"
        style={{
          background: "linear-gradient(135deg, rgba(8, 18, 36, 0.98) 0%, rgba(5, 12, 26, 0.98) 100%)",
          boxShadow: `0 25px 80px -15px ${meta.glow}, 0 0 0 1px rgba(255, 255, 255, 0.08)`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-pink-500/20 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: `${meta.color}15`,
                border: `1px solid ${meta.color}40`,
                color: meta.color,
                fontFamily: "Inter, sans-serif"
              }}
            >
              <meta.icon size={12} />
              {normalizeCategory(project.category)}
            </span>
            {project.isFeatured && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-zinc-500/15 border border-zinc-400/35 text-pink-300">
                <Star size={10} fill="currentColor" /> Featured
              </span>
            )}
            {liveUrl && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live in Production
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {/* Mockup Frame */}
          <div className="rounded-2xl overflow-hidden border border-pink-500/20 bg-[#070f1e] shadow-xl mb-6">
            {/* Browser top chrome */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-black/40 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-pink-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.05] text-[11px] text-slate-400 font-mono">
                <ShieldCheck size={12} className="text-emerald-400" />
                <span className="truncate max-w-[200px] sm:max-w-[320px]">
                  {extractHostname(liveUrl, `${project.title.toLowerCase().replace(/\s+/g, "-")}.jronix.com`)}
                </span>
              </div>
              <div className="w-12" />
            </div>

            {/* Main Preview Image */}
            <div className="relative aspect-[16/9] sm:aspect-[16/8] bg-black/50 overflow-hidden flex items-center justify-center">
              {selectedImg ? (
                <img
                  src={selectedImg}
                  alt={project.title}
                  className="w-full h-full object-cover sm:object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-500">
                  <Box size={40} />
                  <span className="text-xs">No preview image available</span>
                </div>
              )}
            </div>

            {/* Thumbnails if gallery exists */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-2 p-3 bg-black/30 border-t border-white/5 overflow-x-auto">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImg(img)}
                    className={`shrink-0 w-16 h-10 rounded-lg overflow-hidden border transition-all ${selectedImg === img ? "border-zinc-400 scale-105" : "border-pink-500/20 opacity-60 hover:opacity-100"
                      }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Info */}
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2">
              <h2
                className="text-2xl sm:text-3xl font-bold text-white mb-3"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                {project.title}
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed text-[#8cb3d9] mb-6 whitespace-pre-line"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {project.description || "Custom enterprise software engineered with high performance, scalability, and seamless user experience."}
              </p>

              {/* Tech Stack */}
              {(project.techStack || project.tags || []).length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 font-mono">
                    Technologies & Architecture
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(project.techStack || project.tags || []).map((tech: string) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-lg bg-white/[0.05] border border-pink-500/20 text-slate-200"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Card */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-pink-500/20 flex flex-col gap-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-1">
                Project Actions
              </h4>

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] shadow-lg"
                  style={{
                    background: APP_COLORS.primaryGradient,
                    color: "#ffffff",
                    fontFamily: "Inter, sans-serif"
                  }}
                >
                  <ExternalLink size={15} />
                  <span>Launch Live Site</span>
                </a>
              )}

              {playStore && (
                <a
                  href={playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/[0.06] hover:bg-white/[0.1] text-white border border-pink-500/20 transition-all"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <Smartphone size={15} className="text-emerald-400" />
                  <span>Google Play Store</span>
                </a>
              )}

              {appStore && appStore !== "#" && (
                <a
                  href={appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/[0.06] hover:bg-white/[0.1] text-white border border-pink-500/20 transition-all"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <Smartphone size={15} className="text-zinc-400" />
                  <span>Apple App Store</span>
                </a>
              )}

              <button
                onClick={() => onViewCaseStudy(project._id || project.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-pink-500/10 hover:bg-pink-500/20 text-zinc-300 border border-pink-500/30 transition-all"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                <span>Full Case Study</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// PROJECT CARD
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export function ProjectCard({
  project,
  index,
  onClick,
  onQuickView
}: {
  project: any;
  index: number;
  onClick: () => void;
  onQuickView?: (project: any) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);

  const meta = getCategoryMeta(project.category);
  const color = meta.color;
  const liveUrl = cleanLiveUrl(project.link);
  const normalizedCat = normalizeCategory(project.category);
  const isMobile = normalizedCat === "Mobile App";
  const hostname = extractHostname(liveUrl, `${project.title?.toLowerCase().replace(/\s+/g, "-")}.jronix.agency`);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full"
      style={{
        background: "linear-gradient(180deg, rgba(10, 22, 44, 0.75) 0%, rgba(6, 14, 28, 0.85) 100%)",
        border: `1px solid ${hovered ? color + "60" : "rgba(255,255,255,0.07)"}`,
        boxShadow: hovered
          ? `0 24px 60px -12px ${color}30, 0 0 0 1px ${color}30`
          : "0 6px 24px rgba(0,0,0,0.45)",
        backdropFilter: "blur(14px)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Top glowing beam */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scaleX(1)" : "scaleX(0.4)",
        }}
      />

      {/* Ambient background bloom */}
      <div
        className="absolute -top-16 -right-16 w-44 h-44 rounded-full pointer-events-none transition-opacity duration-500 blur-3xl"
        style={{
          background: color,
          opacity: hovered ? 0.18 : 0.04,
        }}
      />

      {/* â”€â”€ Mockup Chrome Header â”€â”€ */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5 select-none border-b"
        style={{
          background: "rgba(5, 11, 22, 0.95)",
          borderColor: "rgba(255, 255, 255, 0.06)"
        }}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-pink-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>

        {/* Address badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/[0.04] text-[10px] text-slate-400 font-mono max-w-[170px] truncate">
          {isMobile ? (
            <Smartphone size={10} style={{ color }} className="shrink-0" />
          ) : (
            <Globe size={10} style={{ color }} className="shrink-0" />
          )}
          <span className="truncate">{hostname}</span>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-1">
          {liveUrl ? (
            <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/25">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          ) : (
            <span className="text-[9px] font-medium text-slate-500 bg-white/[0.03] px-1.5 py-0.5 rounded">
              Engineered
            </span>
          )}
        </div>
      </div>

      {/* â”€â”€ Image & Hover Action Overlay â”€â”€ */}
      <div className="relative overflow-hidden bg-slate-950/60" style={{ height: 210, flexShrink: 0 }}>
        {project.image ? (
          <>
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
              animate={{ scale: hovered ? 1.06 : 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to bottom, transparent 35%, rgba(6,14,28,0.92) 100%)",
              }}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-slate-950">
            <Box size={36} style={{ color: color + "50" }} />
            <span className="text-xs text-slate-500 font-mono">Digital Solution</span>
          </div>
        )}

        {/* Category & Featured Badge (top left) */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none">
          <span
            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm"
            style={{
              background: `${color}25`,
              border: `1px solid ${color}60`,
              color: color,
              fontFamily: "Inter, sans-serif"
            }}
          >
            <meta.icon size={11} />
            {normalizedCat}
          </span>
          {project.isFeatured && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md bg-zinc-500/20 border border-zinc-400/40 text-pink-300">
              <Star size={9} fill="currentColor" /> Featured
            </span>
          )}
        </div>

        {/* Hover Quick Action Buttons (bottom overlay) */}
        <div
          className={`absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 transition-all duration-300 ${hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
            }`}
        >
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.9), rgba(236, 72, 153,0.9))",
                border: "1px solid rgba(255,255,255,0.2)"
              }}
            >
              <ExternalLink size={12} />
              <span>Live Demo</span>
            </a>
          ) : <div />}

          {onQuickView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(project);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/90 bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-md shadow-lg transition-all hover:scale-105"
            >
              <Eye size={12} />
              <span>Quick Preview</span>
            </button>
          )}
        </div>
      </div>

      {/* â”€â”€ Content & Tech Tags â”€â”€ */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="text-lg font-bold text-white mb-2 leading-snug line-clamp-1 transition-colors duration-300"
          style={{
            fontFamily: "Rajdhani, sans-serif",
            fontSize: "21px",
            color: hovered ? "#ffffff" : "#e8f4ff"
          }}
        >
          {project.title}
        </h3>

        <p
          className="text-xs sm:text-sm leading-relaxed flex-1 line-clamp-2 mb-4"
          style={{ color: "#7fa5c8", fontFamily: "Inter, sans-serif" }}
        >
          {project.description || "Scalable digital architecture built with state-of-the-art standards and modern design."}
        </p>

        {/* Footer: Tech Stack + Arrow CTA */}
        <div
          className="flex items-center justify-between pt-3.5 mt-auto"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex flex-wrap gap-1.5 items-center">
            {(project.techStack || project.tags || []).slice(0, 3).map((tag: string) => (
              <span
                key={tag}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-md transition-colors"
                style={{
                  background: hovered ? `${color}15` : "rgba(255,255,255,0.04)",
                  border: `1px solid ${hovered ? color + "30" : "rgba(255,255,255,0.08)"}`,
                  color: hovered ? color : "#94a3b8",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {tag}
              </span>
            ))}
            {(project.techStack || project.tags || []).length > 3 && (
              <span className="text-[10px] text-slate-500 font-mono">
                +{(project.techStack || project.tags || []).length - 3}
              </span>
            )}
          </div>

          <motion.div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-2"
            animate={{
              x: hovered ? 3 : 0,
              background: hovered ? color + "25" : "rgba(255,255,255,0.04)",
              borderColor: hovered ? color + "60" : "rgba(255,255,255,0.08)",
            }}
            style={{ border: "1px solid" }}
          >
            <ArrowUpRight size={14} style={{ color: hovered ? color : "#7aa8cc" }} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// SPOTLIGHT HERO CARD (FLAGSHIP SHOWCASE)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function ProjectSpotlightCard({
  project,
  onClick,
  onQuickView
}: {
  project: any;
  onClick: () => void;
  onQuickView: (project: any) => void;
}) {
  const meta = getCategoryMeta(project.category);
  const color = meta.color;
  const liveUrl = cleanLiveUrl(project.link);
  const hostname = extractHostname(liveUrl, `${project.title?.toLowerCase().replace(/\s+/g, "-")}.jronix.agency`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl overflow-hidden border border-pink-500/20 p-1 sm:p-2 mb-10 group"
      style={{
        background: "linear-gradient(135deg, rgba(14,28,54,0.85) 0%, rgba(6,14,30,0.95) 100%)",
        boxShadow: `0 20px 70px -15px ${color}20, 0 0 0 1px ${color}20`,
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Ambient background glow */}
      <div
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-20"
        style={{ background: color }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-15"
        style={{ background: "#6366f1" }}
      />

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center p-5 sm:p-7 relative z-10">
        {/* Left: Device / Browser Mockup Preview */}
        <div className="lg:col-span-7">
          <div
            onClick={onClick}
            className="rounded-2xl overflow-hidden border border-pink-500/20 bg-[#070f1e] shadow-2xl cursor-pointer group/mockup relative"
          >
            {/* Browser top chrome */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-black/40 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-pink-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.04] text-[11px] text-slate-300 font-mono">
                <Globe size={11} style={{ color }} />
                <span>{hostname}</span>
              </div>
              {liveUrl ? (
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
                </span>
              ) : <div className="w-10" />}
            </div>

            {/* Main Preview Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/mockup:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-900">
                  <Box size={48} className="text-slate-600" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* View Overlay Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-violet-600/90 shadow-xl border border-white/20">
                  <Eye size={14} />
                  <span>Inspect Case Study</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Flagship Project Details */}
        <div className="lg:col-span-5 flex flex-col">
          {/* Badge */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
              style={{
                background: "rgba(236, 72, 153, 0.15)",
                border: "1px solid rgba(236, 72, 153, 0.4)",
                color: "#ec4899",
                fontFamily: "Inter, sans-serif"
              }}
            >
              <Star size={12} fill="currentColor" />
              Flagship Showcase
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full text-slate-300 bg-white/[0.05] border border-pink-500/20"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {normalizeCategory(project.category)}
            </span>
          </div>

          <h3
            className="text-2xl sm:text-3xl font-bold text-white mb-3"
            style={{ fontFamily: "Rajdhani, sans-serif", lineHeight: 1.15 }}
          >
            {project.title}
          </h3>

          <p
            className="text-sm leading-relaxed text-[#8cb3d9] mb-5 line-clamp-3 sm:line-clamp-4"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {project.description || "An enterprise-grade software delivery engineered with high reliability, dynamic interactivity, and modern design principles."}
          </p>

          {/* Tech stack */}
          {(project.techStack || project.tags || []).length > 0 && (
            <div className="mb-6">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2">
                Core Technologies
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(project.techStack || project.tags || []).map((t: string) => (
                  <span
                    key={t}
                    className="text-xs font-medium px-3 py-1 rounded-lg bg-white/[0.06] border border-pink-500/20 text-slate-200"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-auto">
            <button
              onClick={onClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all hover:scale-105 shadow-lg"
              style={{
                background: APP_COLORS.primaryGradient,
                color: "#ffffff",
                fontFamily: "Inter, sans-serif",
                boxShadow: `0 8px 24px -4px ${APP_COLORS.primaryGlow}`,
              }}
            >
              <span>Explore Case Study</span>
              <ArrowRight size={16} />
            </button>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/15 transition-all"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                <ExternalLink size={15} />
                <span>Live Demo</span>
              </a>
            )}

            <button
              onClick={() => onQuickView(project)}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/[0.05] transition-all"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <Eye size={15} />
              <span>Preview</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// LOADING SKELETON
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function ProjectSkeleton() {
  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/5 animate-pulse flex flex-col"
      style={{ background: "rgba(8,18,36,0.6)" }}
    >
      <div className="h-9 bg-white/[0.03] border-b border-white/5 px-3 flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
        <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
        <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
      </div>
      <div className="h-[200px] bg-white/[0.04]" />
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div>
          <div className="h-5 rounded-lg w-3/4 bg-white/[0.08] mb-2" />
          <div className="h-3 rounded-lg w-full bg-white/[0.04] mb-1.5" />
          <div className="h-3 rounded-lg w-2/3 bg-white/[0.04]" />
        </div>
        <div className="flex justify-between items-center pt-3 border-t border-white/5">
          <div className="flex gap-1.5">
            <div className="h-5 w-14 rounded bg-white/[0.06]" />
            <div className="h-5 w-14 rounded bg-white/[0.06]" />
          </div>
          <div className="w-7 h-7 rounded-full bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// MAIN PORTFOLIO COMPONENT
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// ── 1-Per-Line Sticky Parallax Stacking Project Card ──
function ParallaxProjectCard({
  project,
  index,
  total,
  onNavigate,
}: {
  project: any;
  index: number;
  total: number;
  onNavigate: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax depth & scale as each card glides up and stacks over the previous one
  const targetScale = 1 - Math.max(0, total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0.4, 0.92], [1, targetScale]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const techs = Array.isArray(project.technologies)
    ? project.technologies
    : Array.isArray(project.tags)
      ? project.tags
      : [];

  return (
    <div
      ref={cardRef}
      className="sticky w-full"
      style={{
        top: `calc(88px + ${index * 24}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          background: "#141418",
          border: `1px solid ${APP_COLORS.borderSubtle}`,
          boxShadow: `0 28px 70px rgba(9, 9, 11, 0.95), 0 0 38px rgba(255, 255, 255, 0.14)`,
        }}
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        onClick={onNavigate}
        className="group relative rounded-3xl overflow-hidden cursor-pointer transition-colors duration-300 hover:border-zinc-400/50"
      >
        {/* Top Neon Hairline */}
        <div
          className="h-[2px] w-full opacity-90"
          style={{ background: APP_COLORS.primaryGradient }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Parallax Image Showcase */}
          <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-[460px] overflow-hidden bg-[#111114]">
            <motion.img
              style={{ y: imageY }}
              src={
                project.image ||
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
              }
              alt={project.title}
              className="w-full h-[115%] -mt-[7%] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(9, 9, 11, 0.2) 0%, rgba(20, 20, 24, 0.65) 100%)",
              }}
            />

            {/* Index + Category Overlay */}
            <div className="absolute top-4 left-4 flex items-center gap-2.5">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full text-white"
                style={{
                  background: "rgba(9, 9, 11, 0.78)",
                  border: `1px solid ${APP_COLORS.borderSubtle}`,
                  backdropFilter: "blur(8px)",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className="text-[11px] font-semibold px-3 py-1 rounded-full text-white"
                style={{ background: APP_COLORS.primaryGradient }}
              >
                {normalizeCategory(project.category)}
              </span>
            </div>
          </div>

          {/* Right: Editorial Details */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
                >
                  Featured Case Study
                </span>
                {project.isFeatured && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-zinc-500/15 border border-zinc-400/35 text-pink-300">
                    <Star size={10} fill="currentColor" /> Featured
                  </span>
                )}
              </div>

              <h4
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug mb-3 group-hover:text-zinc-200 transition-colors"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {project.title}
              </h4>

              <p
                className="text-xs sm:text-sm leading-relaxed line-clamp-3"
                style={{ color: APP_COLORS.textMuted, fontFamily: "Inter, sans-serif" }}
              >
                {project.description ||
                  project.summary ||
                  "Engineered with modern architecture, scalable performance, and seamless user experience."}
              </p>

              {techs.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {techs.slice(0, 4).map((tech: string, idx: number) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-md text-slate-200"
                      style={{
                        background: "rgba(255, 255, 255, 0.14)",
                        border: `1px solid ${APP_COLORS.borderSubtle}`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-pink-500/20">
              <span
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: APP_COLORS.primaryGradient,
                  boxShadow: `0 6px 22px ${APP_COLORS.primaryGlow}`,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <span>Explore Project</span>
                <ArrowRight size={15} />
              </span>

              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{
                  background: "rgba(255, 255, 255, 0.14)",
                  border: `1px solid ${APP_COLORS.borderSubtle}`,
                }}
              >
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── Interactive 3D Layered Showcase Stage ──
function Interactive3DShowcase({
  flagshipProject,
  onClick,
}: {
  flagshipProject: any;
  onClick: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 18]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -8]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.18);
    mouseY.set(-0.1);
  };

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="lg:col-span-5 relative cursor-pointer group py-3"
      style={{ perspective: "1200px" }}
    >
      {/* 3D Floor Ambient Shadow */}
      <div
        className="absolute -bottom-3 left-8 right-8 h-10 rounded-full blur-2xl pointer-events-none opacity-65 transition-opacity duration-500 group-hover:opacity-90"
        style={{
          background: `linear-gradient(90deg, ${APP_COLORS.primaryGlow}, ${APP_COLORS.secondaryGlow}, ${APP_COLORS.tertiaryGlow})`,
        }}
      />

      <motion.div
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-2xl"
      >
        {/* Layer 1: Base 3D Glass Browser */}
        <div
          className="rounded-2xl overflow-hidden relative"
          style={{
            background: "linear-gradient(145deg, #141418 0%, #09090b 58%, #141418 100%)",
            border: "1.5px solid rgba(255, 255, 255, 0.14)",
            boxShadow: `0 25px 60px rgba(9, 9, 11, 0.9), 0 0 40px rgba(255, 255, 255, 0.14)`,
          }}
        >
          {/* Neon Top Hairline */}
          <div className="h-[2px] w-full" style={{ background: APP_COLORS.primaryGradient }} />

          {/* Browser Top Chrome */}
          <div className="px-4 py-2.5 flex items-center justify-between bg-[#111114]/90 border-b border-zinc-400/20">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
            </div>
            <div className="text-[10px] font-mono text-zinc-200/80 bg-zinc-500/10 px-2.5 py-0.5 rounded-full border border-zinc-400/20">
              jronix.agency
            </div>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400/70" />
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400/70" />
            </div>
          </div>

          {/* Mini Mockup Body */}
          <div className="p-4 sm:p-5 text-white relative">
            <div className="flex items-center justify-between text-[10px] text-slate-300 mb-4 pb-2 border-b border-pink-500/20">
              <span className="font-bold text-white flex items-center gap-1.5">
                <span
                  className="w-4 h-4 rounded-full inline-flex items-center justify-center text-[9px] text-white font-bold"
                  style={{ background: APP_COLORS.primaryGradient }}
                >
                  J
                </span>
                JRonix
              </span>
              <div className="hidden sm:flex items-center gap-3 text-[10px] text-slate-300">
                <span>Home</span>
                <span>About</span>
                <span>Services</span>
                <span>Portfolio</span>
              </div>
              <span
                className="px-2.5 py-0.5 rounded-full text-white text-[9px] font-semibold"
                style={{ background: APP_COLORS.primaryGradient }}
              >
                Get Started
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-center py-2">
              <div className="col-span-7">
                <h4 className="text-lg sm:text-xl font-bold leading-tight mb-1.5">
                  Build Your{" "}
                  <span
                    className="block"
                    style={{
                      background: APP_COLORS.textGradient,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Dream Project
                  </span>
                </h4>
                <p className="text-[10px] sm:text-[11px] text-slate-300 mb-3 leading-relaxed">
                  We turn ideas into powerful digital solutions.
                </p>
                <span
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: APP_COLORS.primaryGradient,
                    boxShadow: `0 4px 16px ${APP_COLORS.primaryGlow}`,
                  }}
                >
                  Explore Our Work <ArrowRight size={11} />
                </span>
              </div>

              {/* Layer 2: Floating 3D Project Preview Card */}
              <div
                className="col-span-5 relative"
                style={{ transform: "translateZ(36px)", transformStyle: "preserve-3d" }}
              >
                {flagshipProject?.image ? (
                  <img
                    src={flagshipProject.image}
                    alt={flagshipProject.title || "Featured Project"}
                    className="w-full h-24 sm:h-28 object-cover rounded-xl border border-zinc-400/45 shadow-2xl"
                    style={{ boxShadow: "0 16px 30px rgba(9, 9, 11, 0.85), 0 0 18px rgba(255, 255, 255, 0.14)" }}
                  />
                ) : (
                  <div className="w-full h-24 sm:h-28 rounded-xl bg-zinc-500/15 border border-zinc-400/35 flex items-center justify-center">
                    <Monitor size={28} className="text-zinc-400" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Layer 3: Floating 3D Live Status Pill (Top-Right) */}
        <div
          className="hidden sm:flex items-center gap-1.5 absolute -top-3 right-5 px-3 py-1 rounded-full text-[10px] font-semibold text-white shadow-xl"
          style={{
            transform: "translateZ(52px)",
            background: "rgba(20, 20, 24, 0.92)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 10px 25px rgba(9, 9, 11, 0.85), 0 0 16px rgba(255, 255, 255, 0.14)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>50+ Shipped</span>
        </div>

        {/* Layer 4: Floating 3D </> Neon Cube Badge (Bottom-Right) */}
        <div
          className="hidden sm:flex absolute -bottom-3 -right-2 w-12 h-12 rounded-xl items-center justify-center text-white font-bold shadow-2xl"
          style={{
            transform: "translateZ(64px)",
            background: APP_COLORS.primaryGradient,
            border: `1px solid ${APP_COLORS.borderGlow}`,
            boxShadow: `0 14px 30px rgba(9, 9, 11, 0.9), 0 0 24px ${APP_COLORS.primaryGlow}`,
          }}
        >
          <Code2 size={20} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [active, setActive] = useState("All");
  const [projectsData, setProjectsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProject, setQuickViewProject] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<"spotlight" | "grid">("spotlight");

  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await apiClient.get('/projects');
        const list = Array.isArray(response.data) ? [...response.data] : [];
        list.sort((a: any, b: any) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          if (dateA !== dateB) return dateB - dateA;
          return String(b._id || b.id || "").localeCompare(String(a._id || a.id || ""));
        });
        setProjectsData(list);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Normalize categories across data and remove duplicates
  const { filters, filteredProjects, flagshipProject, companionProjects } = useMemo(() => {
    const categoriesSet = new Set<string>();
    projectsData.forEach(p => {
      if (p.category) {
        categoriesSet.add(normalizeCategory(p.category));
      }
    });

    const categoryList = ["All", ...Array.from(categoriesSet)];

    const filtered = active === "All"
      ? projectsData
      : projectsData.filter(p => normalizeCategory(p.category) === active);

    // Identify flagship project for spotlight view
    const flagship = filtered.find(p => p.isFeatured) || filtered[0] || null;
    const rest = flagship ? filtered.filter(p => (p._id || p.id) !== (flagship._id || flagship.id)) : filtered;

    return {
      filters: categoryList,
      filteredProjects: filtered,
      flagshipProject: flagship,
      companionProjects: rest,
    };
  }, [projectsData, active]);

  return (
    <section id="work" className="py-16 md:py-24 relative overflow-x-clip border-t border-b border-pink-500/20" style={{ backgroundColor: "transparent" }}>
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">

        {/* â”€â”€ Section Header â”€â”€ */}
        <div ref={headingRef} className="mb-10 md:mb-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 text-xs font-medium px-4 py-1.5 rounded-full mb-4"
            style={{
              color: "#e2e8f0",
              fontFamily: "Inter, sans-serif",
              background: "rgba(20, 20, 24, 0.88)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            <Star size={13} className="text-white" fill="currentColor" />
            <span>Our Portfolio</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <h2
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4.5vw, 3.35rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: "#ffffff" }}>Featured </span>
              <span
                style={{
                  background: APP_COLORS.textGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Works &amp; Solutions
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18 }}
            className="text-sm max-w-xl mx-auto leading-relaxed mt-3"
            style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
          >
            Innovative digital solutions crafted with passion and precision.
          </motion.p>
          <div
            className="mx-auto mt-4 h-[2px] w-16 rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, #ff7a00, transparent)",
              boxShadow: "0 0 12px rgba(255, 255, 255, 0.14)",
            }}
          />
        </div>

        {/* â”€â”€ Top 3-Column Showcase Row â”€â”€ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center mb-12 md:mb-14">
          {/* Left: Interactive 3D Layered Showcase */}
          <Interactive3DShowcase
            flagshipProject={flagshipProject}
            onClick={() => navigate("/projects")}
          />

          {/* Middle: Discover Our Amazing Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 text-left"
          >
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs mb-4"
              style={{
                background: "rgba(20, 20, 24, 0.88)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                color: "#e4e4e7",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <Rocket size={13} className="text-zinc-400" />
              <span>Our Latest Projects</span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-3"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Discover Our{" "}
              <span
                style={{
                  background: APP_COLORS.textGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Amazing
              </span>{" "}
              Projects
            </h3>

            <p
              className="text-xs sm:text-sm leading-relaxed mb-6"
              style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
            >
              From mobile apps to web platforms, we deliver high-quality, scalable, and user-friendly solutions for businesses worldwide.
            </p>

            <button
              onClick={() => navigate("/projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: APP_COLORS.primaryGradient,
                boxShadow: `0 8px 24px ${APP_COLORS.primaryGlow}`,
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span>View All Projects</span>
              <ArrowRight size={15} />
            </button>
          </motion.div>

          {/* Right: 4 Interactive Category Pills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3 flex flex-col gap-3"
          >
            {[
              { title: "Mobile Apps", sub: "iOS & Android", filterKey: "Mobile App", icon: Smartphone, color: "#ff7a00" },
              { title: "Web Platforms", sub: "Modern & Scalable", filterKey: "Web", icon: Globe, color: "#ec4899" },
              { title: "WordPress", sub: "Custom Solutions", filterKey: "WordPress & CMS", icon: Layers, color: "#ff7a00" },
              { title: "Web Development", sub: "Full Stack Expertise", filterKey: "All", icon: Code2, color: "#818cf8" },
            ].map((pill) => {
              const PillIcon = pill.icon;
              const isSelected = active === pill.filterKey;
              return (
                <button
                  key={pill.title}
                  onClick={() => setActive(pill.filterKey)}
                  className="flex items-center gap-3.5 px-4 py-3 rounded-2xl text-left transition-all duration-300 hover:-translate-x-0.5"
                  style={{
                    background: isSelected
                      ? "linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(20, 20, 24, 0.94) 100%)"
                      : "rgba(20, 20, 24, 0.86)",
                    border: `1px solid ${isSelected ? "rgba(255, 255, 255, 0.14)" : APP_COLORS.borderSubtle}`,
                    boxShadow: isSelected ? `0 0 24px ${APP_COLORS.primaryGlow}` : "0 8px 20px rgba(9, 9, 11, 0.55)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${pill.color}1e`,
                      border: `1px solid ${pill.color}45`,
                    }}
                  >
                    <PillIcon size={18} style={{ color: pill.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate" style={{ fontFamily: "Inter, sans-serif" }}>
                      {pill.title}
                    </div>
                    <div className="text-[11px] text-slate-300 truncate" style={{ fontFamily: "Inter, sans-serif" }}>
                      {pill.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* ── 1-Per-Line Sticky Parallax Stacking Project Cards ── */}
        {loading ? (
          <div className="flex flex-col gap-6">
            {[1, 2, 3].map((i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center rounded-3xl border border-zinc-400/20 bg-[#141418]/85"
          >
            <Sparkles size={32} className="text-zinc-400 mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">No Projects in {active}</h3>
            <button
              onClick={() => setActive("All")}
              className="mt-2 px-6 py-2 rounded-full text-xs font-semibold text-white"
              style={{ background: APP_COLORS.primaryGradient }}
            >
              Show All Works
            </button>
          </motion.div>
        ) : (
          <div className="relative flex flex-col gap-16 md:gap-24 pb-12">
            {filteredProjects.slice(0, 6).map((project, i, arr) => (
              <ParallaxProjectCard
                key={project._id || project.id || i}
                project={project}
                index={i}
                total={arr.length}
                onNavigate={() => navigate(`/project/${project._id || project.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProject && (
          <ProjectQuickViewModal
            project={quickViewProject}
            onClose={() => setQuickViewProject(null)}
            onViewCaseStudy={(id) => {
              setQuickViewProject(null);
              navigate(`/project/${id}`);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
