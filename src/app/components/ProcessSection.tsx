import { motion } from "motion/react";
import { Network, Cpu, Settings, Code, Lightbulb, PenTool, CheckCircle, Rocket, Wrench, ArrowRight, Zap, ShieldCheck, CloudUpload, Headphones } from "lucide-react";
import { useProcesses } from "../hooks/useProcesses";
import ourStoryBg from "../../imports/our_story_bg.jpg";
import logoImg from "../../imports/photo_2026-06-14_20-40-57.jpg";

const iconMap: { [key: string]: any } = {
  Network,
  Cpu,
  Settings,
  Code,
  Lightbulb,
  PenTool,
  CheckCircle,
  Rocket,
  Wrench,
  ShieldCheck,
  CloudUpload,
  Headphones,
};

const cardThemes = [
  { color: "#38bdf8", border: "rgba(56, 189, 248, 0.55)", bg: "linear-gradient(145deg, rgba(14, 165, 233, 0.22) 0%, rgba(6, 18, 48, 0.92) 60%)", glow: "rgba(56, 189, 248, 0.25)" },
  { color: "#a855f7", border: "rgba(168, 85, 247, 0.55)", bg: "linear-gradient(145deg, rgba(139, 92, 246, 0.24) 0%, rgba(14, 14, 48, 0.92) 60%)", glow: "rgba(168, 85, 247, 0.25)" },
  { color: "#2dd4bf", border: "rgba(45, 212, 191, 0.55)", bg: "linear-gradient(145deg, rgba(20, 184, 166, 0.22) 0%, rgba(6, 28, 44, 0.92) 60%)", glow: "rgba(45, 212, 191, 0.25)" },
  { color: "#818cf8", border: "rgba(129, 140, 248, 0.55)", bg: "linear-gradient(145deg, rgba(99, 102, 241, 0.24) 0%, rgba(10, 18, 52, 0.92) 60%)", glow: "rgba(129, 140, 248, 0.25)" },
  { color: "#34d399", border: "rgba(52, 211, 153, 0.55)", bg: "linear-gradient(145deg, rgba(16, 185, 129, 0.22) 0%, rgba(6, 28, 42, 0.92) 60%)", glow: "rgba(52, 211, 153, 0.25)" },
  { color: "#fb923c", border: "rgba(251, 146, 60, 0.55)", bg: "linear-gradient(145deg, rgba(249, 115, 22, 0.22) 0%, rgba(28, 16, 22, 0.92) 60%)", glow: "rgba(251, 146, 60, 0.25)" },
];

export function ProcessSection() {
  const { processes, loading } = useProcesses();

  if (loading) {
    return (
      <div className="py-24 flex justify-center">
        <div className="w-8 h-8 border-2 border-[var(--primary-accent)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!processes || processes.length === 0) return null;

  const leftProcesses = processes.slice(0, Math.ceil(processes.length / 2));
  const rightProcesses = processes.slice(Math.ceil(processes.length / 2));

  const renderCard = (process: any, globalIndex: number, side: "left" | "right") => {
    const IconComponent = iconMap[process.icon] || Settings;
    const theme = cardThemes[globalIndex % cardThemes.length];
    const stepLabel = `0${process.stepNumber || globalIndex + 1}`;

    return (
      <motion.div
        key={process._id || globalIndex}
        initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: (globalIndex % 3) * 0.12 }}
        className="group relative"
      >
        {/* Glowing Connector Line to Center on Desktop */}
        <div
          className={`hidden lg:flex items-center absolute top-1/2 -translate-y-1/2 w-12 xl:w-20 pointer-events-none ${
            side === "left" ? "left-full" : "right-full flex-row-reverse"
          }`}
        >
          <div
            className="w-full h-[2px]"
            style={{
              background:
                side === "left"
                  ? `linear-gradient(90deg, ${theme.color}, rgba(56, 189, 248, 0.35))`
                  : `linear-gradient(270deg, ${theme.color}, rgba(56, 189, 248, 0.35))`,
              boxShadow: `0 0 10px ${theme.glow}`,
            }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{
              background: "#38bdf8",
              boxShadow: "0 0 12px #38bdf8",
            }}
          />
        </div>

        {/* Floating Step Number Badge */}
        <div
          className="absolute -top-3 left-4 z-20 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-950 shadow-md"
          style={{
            background: theme.color,
            boxShadow: `0 0 14px ${theme.glow}`,
            fontFamily: "JetBrains Mono, monospace",
          }}
        >
          {stepLabel}
        </div>

        {/* Card Container */}
        <div
          className="rounded-2xl p-4 sm:p-5 transition-all duration-300 group-hover:-translate-y-1 relative overflow-hidden"
          style={{
            background: theme.bg,
            border: `1px solid ${theme.border}`,
            boxShadow: `0 10px 30px rgba(2, 8, 23, 0.7), 0 0 22px ${theme.glow}`,
            backdropFilter: "blur(14px)",
          }}
        >
          <div className="flex items-center gap-4">
            {/* Icon Box */}
            <div
              className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{
                background: `${theme.color}22`,
                border: `1px solid ${theme.color}55`,
                boxShadow: `0 0 16px ${theme.glow}`,
              }}
            >
              <IconComponent size={21} style={{ color: theme.color }} />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0 text-left">
              <h3
                className="text-base sm:text-[17px] text-white font-bold mb-1 leading-snug"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {process.title}
              </h3>
              <p
                className="text-xs text-slate-300 leading-relaxed line-clamp-2"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {process.description}
              </p>
            </div>

            {/* Right Arrow Circle */}
            <span
              className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white/80 group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5"
              style={{
                border: `1px solid ${theme.border}`,
                background: `${theme.color}15`,
              }}
            >
              <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="process"
      className="py-14 md:py-24 relative overflow-hidden border-t border-b border-gray-700/70"
    >
      {/* Background Image matching 2nd section */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(${ourStoryBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Overlay matching 2nd section */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(2, 8, 26, 0.65) 0%, rgba(3, 12, 34, 0.52) 50%, rgba(2, 8, 26, 0.72) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full text-xs font-medium mb-4"
            style={{
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              background: "rgba(6, 20, 51, 0.85)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
            }}
          >
            <Zap size={13} className="text-sky-400" />
            <span>Our Process</span>
          </div>

          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.5vw, 3.35rem)",
              color: "#ffffff",
              lineHeight: 1.12,
            }}
            className="mx-auto mb-4"
          >
            Transforming Ideas Into
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #38bdf8 0%, #60a5fa 45%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Actionable Solutions
            </span>
          </h2>

          <p
            className="max-w-2xl mx-auto text-slate-300 text-xs sm:text-sm leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            We follow a clear and strategic process to turn your vision into high-performing digital products. From planning to deployment, we build solutions that create real impact.
          </p>
        </motion.div>

        {/* Responsive 3-Column Layout: Left Cards | Center Jronix Logo Pedestal | Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column (01 - 03) */}
          <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
            {leftProcesses.map((process, i) => renderCard(process, i, "left"))}
          </div>

          {/* Center Jronix Logo Showcase */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 order-1 lg:order-2 relative">
            {/* Ambient Glow */}
            <div
              className="absolute w-64 h-64 rounded-full blur-3xl opacity-45 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(56, 189, 248, 0.6) 0%, rgba(37, 99, 235, 0.2) 60%, transparent 80%)" }}
            />

            {/* Orbiting Glowing Ring */}
            <div className="relative flex items-center justify-center w-60 h-60 sm:w-68 sm:h-68">
              <div
                className="absolute inset-2 rounded-full border border-sky-400/35 animate-[spin_18s_linear_infinite]"
                style={{ boxShadow: "0 0 30px rgba(56, 189, 248, 0.2)" }}
              >
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              </div>
              <div
                className="absolute inset-8 rounded-full border border-indigo-400/25 animate-[spin_12s_linear_infinite_reverse]"
              />

              {/* Tilted Glowing Logo Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ rotate: 0, scale: 1.04 }}
                className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-3xl p-4 flex flex-col items-center justify-center -rotate-3 transition-transform duration-300"
                style={{
                  background: "linear-gradient(145deg, rgba(14, 34, 82, 0.94) 0%, rgba(6, 18, 48, 0.98) 100%)",
                  border: "2px solid rgba(56, 189, 248, 0.65)",
                  boxShadow: "0 18px 45px rgba(2, 8, 23, 0.85), 0 0 36px rgba(56, 189, 248, 0.4), inset 0 0 22px rgba(56, 189, 248, 0.15)",
                }}
              >
                <img
                  src={logoImg}
                  alt="Jronix Logo"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-sky-400/40 shadow-lg mb-2"
                />
                <span
                  className="text-xl sm:text-2xl font-bold text-white tracking-wide leading-none"
                  style={{ fontFamily: "Rajdhani, sans-serif" }}
                >
                  Jronix
                </span>
                <span
                  className="text-[9px] sm:text-[10px] text-sky-300 mt-1 tracking-wider"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Build • Innovate • Grow
                </span>
              </motion.div>
            </div>

            {/* Pedestal Base Glow */}
            <div
              className="w-44 h-4 rounded-full -mt-4 blur-sm opacity-80"
              style={{
                background: "radial-gradient(ellipse, rgba(56, 189, 248, 0.75) 0%, rgba(37, 99, 235, 0.25) 60%, transparent 100%)",
              }}
            />
          </div>

          {/* Right Column (04 - 06) */}
          <div className="lg:col-span-4 flex flex-col gap-6 order-3">
            {rightProcesses.map((process, i) => renderCard(process, leftProcesses.length + i, "right"))}
          </div>
        </div>

        {/* Bottom CTA Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-14 flex justify-center relative z-20"
        >
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(6, 20, 51, 0.88)",
              border: "1px solid rgba(56, 189, 248, 0.45)",
              boxShadow: "0 8px 28px rgba(2, 8, 23, 0.7), 0 0 20px rgba(56, 189, 248, 0.2)",
              backdropFilter: "blur(12px)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <span>Let&apos;s Build Something Great</span>
            <ArrowRight size={15} className="text-sky-400 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
