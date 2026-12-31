import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { CheckCircle, Users, Smartphone, Calendar, Star } from "lucide-react";
import apiClient from "../../api/client";
import { APP_COLORS } from "../../core/appColor";

const iconMap: Record<string, any> = {
  "check-circle": CheckCircle,
  users: Users,
  smartphone: Smartphone,
  calendar: Calendar,
  star: Star,
};

const statThemes = [
  { color: "#38bdf8", border: "rgba(56, 189, 248, 0.6)", bg: "linear-gradient(155deg, rgba(14, 165, 233, 0.25) 0%, rgba(6, 18, 48, 0.92) 55%, rgba(4, 12, 32, 0.96) 100%)", glow: "rgba(56, 189, 248, 0.3)" },
  { color: "#a855f7", border: "rgba(168, 85, 247, 0.6)", bg: "linear-gradient(155deg, rgba(139, 92, 246, 0.25) 0%, rgba(14, 14, 48, 0.92) 55%, rgba(6, 10, 32, 0.96) 100%)", glow: "rgba(168, 85, 247, 0.3)" },
  { color: "#2dd4bf", border: "rgba(45, 212, 191, 0.6)", bg: "linear-gradient(155deg, rgba(20, 184, 166, 0.25) 0%, rgba(6, 28, 44, 0.92) 55%, rgba(4, 16, 32, 0.96) 100%)", glow: "rgba(45, 212, 191, 0.3)" },
  { color: "#ec4899", border: "rgba(236, 72, 153, 0.6)", bg: "linear-gradient(155deg, rgba(236, 72, 153, 0.25) 0%, rgba(24, 12, 42, 0.92) 55%, rgba(10, 8, 28, 0.96) 100%)", glow: "rgba(236, 72, 153, 0.3)" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    if (target <= 0) {
      setCount(target);
      return;
    }
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  const [statsData, setStatsData] = useState<any[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSectionRef = useRef<HTMLElement>(null);
  const isVideoInView = useInView(videoSectionRef, { amount: 0.1 });

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    if (isVideoInView) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isVideoInView]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await apiClient.get("/stats");
        setStatsData(response.data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <>
      {/* Full-Width Auto-Play Intro Video Section */}
      <section
        ref={videoSectionRef}
        className="w-full relative overflow-hidden border-t border-b border-gray-700/70 bg-black"
      >
        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}inretovideo.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-auto max-h-[85vh] object-cover block"
        />
      </section>

      {statsData.length > 0 && (
      <section id="stats" className="py-14 md:py-20 relative overflow-hidden border-b border-gray-700/70">
      <div className="max-w-6xl mx-auto relative px-4 sm:px-6 z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-[1px] w-12 opacity-60" style={{ background: "linear-gradient(to right, transparent, #38bdf8)" }} />
            <span
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full"
              style={{
                color: "#7dd3fc",
                fontFamily: "Inter, sans-serif",
                background: "rgba(6, 20, 51, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.35)",
              }}
            >
              Our Achievements
            </span>
            <div className="h-[1px] w-12 opacity-60" style={{ background: "linear-gradient(to left, transparent, #38bdf8)" }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#ffffff" }}>Delivering </span>
            <span
              style={{
                background: APP_COLORS.textGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Impact
            </span>
            <span style={{ color: "#ffffff" }}> at Scale</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="mt-3 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed"
            style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
          >
            Numbers that reflect our dedication, expertise, and the trust of our clients worldwide.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-[2px] w-20 rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, #38bdf8, #a855f7, transparent)",
              boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)",
              transformOrigin: "center",
            }}
          />
        </div>

        {/* Centered 4-Card Responsive Grid (2-per-row on mobile) */}
        <div className="flex flex-wrap justify-center gap-3.5 sm:gap-6">
          {statsData.slice(0, 4).map((stat, index) => {
            const Icon = iconMap[stat.icon?.toLowerCase()] || [Users, Smartphone, CheckCircle, Star][index % 4];
            const theme = statThemes[index % statThemes.length];

            const valueStr = stat.value || "0";
            const numMatch = valueStr.match(/\d+/);
            const target = numMatch ? parseInt(numMatch[0]) : 0;
            const suffix = valueStr.replace(/\d+/g, "");

            return (
              <motion.div
                key={`${stat.label}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-[calc(50%-7px)] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] flex flex-col items-center text-center p-4 sm:p-7 rounded-2xl relative overflow-hidden group cursor-default transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: theme.bg,
                  border: `1px solid ${theme.border}`,
                  boxShadow: `0 12px 32px rgba(2, 8, 23, 0.75), 0 0 24px ${theme.glow}`,
                  backdropFilter: "blur(16px)",
                }}
              >
                {/* Top & Bottom glow flares */}
                <div
                  className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)` }}
                />
                <div
                  className="pointer-events-none absolute bottom-0 left-6 right-6 h-[1.5px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)` }}
                />

                <div
                  className="w-13 h-13 rounded-2xl flex items-center justify-center mb-5 relative z-10 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${theme.color}22`,
                    border: `1px solid ${theme.border}`,
                    boxShadow: `0 0 18px ${theme.glow}`,
                  }}
                >
                  <Icon size={24} style={{ color: theme.color }} />
                </div>

                <div
                  className="relative z-10 font-bold text-white"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "clamp(2.2rem, 4vw, 3rem)",
                    lineHeight: 1.05,
                  }}
                >
                  <CountUp target={target} suffix={suffix} />
                </div>

                <p
                  className="mt-3 text-xs sm:text-sm font-medium relative z-10"
                  style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
                >
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
      )}
    </>
  );
}
