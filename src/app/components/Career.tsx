import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wifi, TrendingUp, Sparkles, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useJobs } from "../hooks/useJobs";
import { JobCard } from "./JobCard";
import { JobApplyModal } from "./JobApplyModal";
import sectionNeonBg from "../../imports/section_neon_bg.jpg";

const perks = [
  { icon: Wifi, label: "Remote Friendly", desc: "Work from anywhere with async-first collaboration." },
  { icon: TrendingUp, label: "Growth Opportunities", desc: "Mentorship, learning budgets, and clear career paths." },
  { icon: Sparkles, label: "Exciting Projects", desc: "Real-world products shipped to global markets." },
  { icon: Heart, label: "Collaborative Culture", desc: "An engineering-first team that lifts each other up." },
];

export function Career() {
  const { jobs, loading } = useJobs();
  const [applyJob, setApplyJob] = useState<any | null>(null);

  const displayJobs = jobs.slice(0, 6);

  return (
    <section
      id="career"
      className="py-20 md:py-28 relative overflow-hidden border-t border-pink-500/20"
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
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
            >
              Join Our Team
            </p>

            <h2
              className="text-3xl sm:text-5xl font-bold text-white tracking-tight"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Build the <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Future</span> With Us
            </h2>
          </div>

          <p
            className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            We&apos;re always looking for thoughtful engineers and designers who care deeply about craft.
          </p>
        </motion.div>

        {/* Clean Architectural 4-Column Perks Strip */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/10 mb-16 md:mb-20"
          style={{
            background: "#141418",
            border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
          }}
        >
          {perks.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.05] border border-pink-500/20">
                    <Icon size={17} className="text-zinc-200" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">0{i + 1}</span>
                </div>

                <div>
                  <h3
                    className="font-semibold text-base text-white mb-1.5"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {p.label}
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed text-zinc-400"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Open Positions Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-pink-500/20">
          <div>
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-2"
              style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
            >
              Careers
            </p>
            <h3
              className="text-2xl sm:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Explore Open Positions
            </h3>
          </div>

          <Link
            to="/open-positions"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-white transition-colors hover:bg-white/[0.06] self-start sm:self-auto"
            style={{
              background: "#141418",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <span>View All Positions</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Job Listings */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-7 h-7 border-2 border-white/25 border-t-white rounded-full animate-spin" />
          </div>
        ) : displayJobs.length === 0 ? (
          <div
            className="rounded-xl p-8 text-center"
            style={{
              background: "#141418",
              border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
            }}
          >
            <p className="text-sm text-zinc-300 font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
              No open positions listed right now — feel free to reach out via our Contact section.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {displayJobs.map((job, i) => (
              <JobCard key={job._id || job.title} job={job} index={i} onApply={setApplyJob} />
            ))}
          </div>
        )}

        <AnimatePresence>
          {applyJob && <JobApplyModal job={applyJob} onClose={() => setApplyJob(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
