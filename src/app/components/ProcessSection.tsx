import { useState } from "react";
import { motion } from "motion/react";
import {
  Network,
  Cpu,
  Settings,
  Code,
  Lightbulb,
  PenTool,
  CheckCircle,
  Rocket,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { useProcesses } from "../hooks/useProcesses";
import { APP_COLORS } from "../../core/appColor";

const iconMap: Record<string, any> = {
  Network,
  Cpu,
  Settings,
  Code,
  Lightbulb,
  PenTool,
  CheckCircle,
  Rocket,
  Wrench,
};

export function ProcessSection() {
  const { processes, loading } = useProcesses();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (loading) {
    return (
      <div className="py-24 flex justify-center">
        <div className="w-8 h-8 border-2 border-pink-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!processes || processes.length === 0) return null;

  return (
    <section
      id="process"
      className="py-16 md:py-24 relative border-t border-b border-pink-500/20"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: APP_COLORS.primary, fontFamily: "Inter, sans-serif" }}
            >
              Our Process
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Transforming Ideas Into{" "}
              <span
                style={{
                  background: APP_COLORS.textGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Actionable Solutions
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="max-w-md text-sm sm:text-base leading-relaxed text-zinc-400"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            We follow a clear, structured workflow to turn your vision into high-performing digital products — from initial planning to production launch.
          </motion.p>
        </div>

        {/* Interactive Step Selector Bar (Desktop & Tablet) */}
        <div className="hidden md:flex items-center justify-between gap-2 mb-8 p-2 rounded-2xl border border-pink-500/20 bg-[#141418]">
          {processes.map((process: any, i: number) => {
            const isActive = activeIndex === i;
            const stepLabel = String(process.stepNumber ?? i + 1).padStart(2, "0");
            return (
              <button
                key={process._id || i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className="flex-1 flex items-center justify-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                style={{
                  background: isActive ? "rgba(236, 72, 153, 0.14)" : "transparent",
                  color: isActive ? "#ff7a00" : "#a1a1aa",
                  border: isActive ? "1px solid rgba(236, 72, 153, 0.35)" : "1px solid transparent",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <span className="font-mono text-[11px]">{stepLabel}</span>
                <span className="truncate">{process.title}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Process Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {processes.map((process: any, i: number) => {
            const IconComponent = iconMap[process.icon] || Settings;
            const isActive = activeIndex === i;
            const stepLabel = String(process.stepNumber ?? i + 1).padStart(2, "0");

            return (
              <motion.div
                key={process._id || i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
                className="group rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-pointer transition-colors duration-200"
                style={{
                  background: APP_COLORS.surfaceCard,
                  border: isActive
                    ? "1px solid rgba(236, 72, 153, 0.45)"
                    : `1px solid ${APP_COLORS.borderSubtle}`,
                }}
              >
                {/* Top Row: Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold font-mono px-3 py-1 rounded-full"
                    style={{
                      background: isActive ? "rgba(236, 72, 153, 0.16)" : "rgba(255, 255, 255, 0.05)",
                      color: isActive ? "#ff7a00" : "#d4d4d8",
                      border: isActive
                        ? "1px solid rgba(236, 72, 153, 0.35)"
                        : "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    Step {stepLabel}
                  </span>

                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                    style={{
                      background: isActive ? "rgba(236, 72, 153, 0.14)" : "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <IconComponent
                      size={18}
                      style={{ color: isActive ? "#ff7a00" : "#d4d4d8" }}
                    />
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3
                    className="text-lg sm:text-xl font-bold text-white mb-2"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {process.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-zinc-400"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {process.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 md:mt-12 flex justify-center"
        >
          <div
            className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 rounded-2xl sm:rounded-full px-6 sm:px-9 py-3.5"
            style={{
              background: APP_COLORS.surfaceCard,
              border: `1px solid ${APP_COLORS.borderSubtle}`,
            }}
          >
            <div className="flex items-center gap-2">
              <Lightbulb size={16} className="text-pink-400" />
              <span className="text-xs sm:text-sm font-semibold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                Your Vision
              </span>
            </div>
            <ArrowRight size={14} className="text-zinc-500" />
            <div className="flex items-center gap-2">
              <Settings size={16} className="text-pink-400" />
              <span className="text-xs sm:text-sm font-semibold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                Our Process
              </span>
            </div>
            <ArrowRight size={14} className="text-zinc-500" />
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-400" />
              <span className="text-xs sm:text-sm font-semibold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                Real Results
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
