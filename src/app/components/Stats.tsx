import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { CheckCircle, Users, Smartphone, Calendar, Star } from "lucide-react";
import apiClient from "../../api/client";
import sectionNeonBg from "../../imports/section_neon_bg.jpg";

const iconMap: Record<string, any> = {
  "check-circle": CheckCircle,
  users: Users,
  smartphone: Smartphone,
  calendar: Calendar,
  star: Star,
};

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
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

  if (statsData.length === 0) return null;

  return (
        <section
          id="stats"
          className="py-20 md:py-24 relative overflow-hidden border-b border-pink-500/20"
          style={{ backgroundColor: "#09090b" }}
        >
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
            style={{ backgroundImage: `url(${sectionNeonBg})` }}
          />
          <div
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(9, 9, 11, 0.8) 0%, rgba(9, 9, 11, 0.8) 50%, rgba(9, 9, 11, 0.8) 100%)",
            }}
          />
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">
            {/* Clean Editorial Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                  style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
                >
                  Our Achievements
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 }}
                  className="text-3xl sm:text-5xl font-bold text-white tracking-tight"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Delivering <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Impact</span> at Scale
                </motion.h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-sm text-zinc-400 max-w-md leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Numbers that reflect our engineering discipline, long-term client trust, and global delivery.
              </motion.p>
            </div>

            {/* Clean Architectural 4-Column Metrics Bar */}
            <div
              className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/10"
              style={{
                background: "#141418",
                border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
              }}
            >
              {statsData.slice(0, 4).map((stat, index) => {
                const Icon = iconMap[stat.icon?.toLowerCase()] || [Users, Smartphone, CheckCircle, Star][index % 4];
                const valueStr = stat.value || "0";
                const numMatch = valueStr.match(/\d+/);
                const target = numMatch ? parseInt(numMatch[0]) : 0;
                const suffix = valueStr.replace(/\d+/g, "");

                return (
                  <motion.div
                    key={`${stat.label}-${index}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    className={`p-6 sm:p-8 flex flex-col justify-between transition-colors hover:bg-white/[0.02] ${
                      index % 2 === 1 ? "border-l border-pink-500/20 lg:border-l-0" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[11px] font-mono text-zinc-500">0{index + 1}</span>
                      <Icon size={18} className="text-zinc-500" />
                    </div>

                    <div>
                      <div
                        className="font-bold text-white tracking-tight"
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                          lineHeight: 1.05,
                        }}
                      >
                        <CountUp target={target} suffix={suffix} />
                      </div>
                      <p
                        className="mt-2.5 text-xs sm:text-sm font-medium text-zinc-400"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
  );
}
