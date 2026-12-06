import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { Target, Zap, Users, Globe2, Award, Github, Linkedin, Twitter, Lightbulb, Cpu, Rocket, ArrowRight, Gem, Crown, BadgeCheck, Code2, Handshake, Calendar, ShieldCheck } from "lucide-react";
import apiClient from "../../api/client";
import ourStoryBg from "../../imports/our_story_bg.jpg";
import ceoImg from "../../imports/CEO.jpeg";

const iconMap: Record<string, any> = {
  target: Target,
  lightning: Zap,
  users: Users,
  globe: Globe2,
};

function TeamCard({ member, index }: { member: any; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const accentColors = ["var(--primary-accent)", "#a78bfa", "#34d399", "#f472b6"];
  const color = accentColors[index % accentColors.length];
  const isCeo = /ceo|founder/i.test(member.role || "") || index === 0;
  const memberImage = isCeo
    ? ceoImg
    : member.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=0a1120&color=3b82f6&size=300`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative cursor-pointer group"
      style={{ perspective: "1000px", height: 380 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", width: "100%", height: "100%", position: "relative" }}
      >
        {/* ── FRONT ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          {/* Photo */}
          <div className="relative w-full h-[230px] overflow-hidden">
            <img
              src={memberImage}
              alt={member.name}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 40%, rgba(5,12,26,1) 100%)` }} />
            {/* Role badge */}
            <div
              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{ background: `${color}20`, border: `1px solid ${color}50`, color: color, fontFamily: "JetBrains Mono, monospace", backdropFilter: "blur(8px)" }}
            >
              {member.role}
            </div>
          </div>

          {/* Info */}
          <div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: "rgba(5,12,26,0.95)", borderTop: `1px solid ${color}20` }}>
            <h4 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "20px", color: "#e8f4ff" }} className="mb-1">
              {member.name}
            </h4>
            <p className="text-xs mb-3" style={{ color: "#7aa8cc", fontFamily: "Inter, sans-serif" }}>
              {(member.description || member.bio || "").slice(0, 70)}{(member.description || member.bio || "").length > 70 ? "…" : ""}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {member.skills?.slice(0, 3).map((s: string) => (
                <span key={s} className="text-[10px] px-2 py-0.5 rounded" style={{ background: `${color}12`, border: `1px solid ${color}28`, color: color, fontFamily: "JetBrains Mono, monospace" }}>
                  {s}
                </span>
              ))}
              {member.skills?.length > 3 && (
                <span className="text-[10px] px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#7aa8cc", fontFamily: "JetBrains Mono, monospace" }}>
                  +{member.skills.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Left color bar */}
          <div className="absolute top-0 left-0 bottom-0 w-1" style={{ background: color, boxShadow: `2px 0 15px ${color}60` }} />

          {/* Hover hint */}
          <motion.div
            className="absolute bottom-3 right-4 text-xs"
            animate={{ opacity: flipped ? 0 : [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ color: color, fontFamily: "Inter, sans-serif" }}
          >
            hover for more ›
          </motion.div>
        </div>

        {/* ── BACK ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden flex flex-col"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: `linear-gradient(135deg, rgba(5,12,26,0.98) 0%, rgba(10,17,32,0.98) 100%)`,
            border: `1px solid ${color}40`,
            boxShadow: `0 20px 60px ${color}20, inset 0 0 30px ${color}08`
          }}
        >
          {/* Top accent */}
          <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

          <div className="flex-1 p-6 flex flex-col">
            {/* Avatar + Name */}
            <div className="flex items-center gap-4 mb-5">
              <div className="relative shrink-0">
                <img
                  src={memberImage}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover object-top"
                  style={{ border: `2px solid ${color}` }}
                />
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: color, fontSize: "8px", color: "#fff", fontWeight: 700 }}
                >
                  ✓
                </div>
              </div>
              <div>
                <h4 style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "18px", color: "#e8f4ff" }}>
                  {member.name}
                </h4>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: `${color}20`, color: color, fontFamily: "JetBrains Mono, monospace" }}
                >
                  {member.role}
                </span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "#a8c4dd", fontFamily: "Inter, sans-serif" }}>
              {member.description || member.bio || "Passionate team member driving innovation at Jronix Software Solutions."}
            </p>

            {/* All Skills */}
            <div className="mb-5">
              <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "#7aa8cc", fontFamily: "Inter, sans-serif" }}>Expertise</p>
              <div className="flex flex-wrap gap-1.5">
                {member.skills?.map((s: string) => (
                  <span key={s} className="text-[10px] px-2 py-0.5 rounded" style={{ background: `${color}12`, border: `1px solid ${color}28`, color: color, fontFamily: "JetBrains Mono, monospace" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-4" style={{ borderTop: `1px solid ${color}20` }}>
              {[
                { icon: Github, link: member.socialLinks?.github, label: "GitHub" },
                { icon: Linkedin, link: member.socialLinks?.linkedin, label: "LinkedIn" },
                { icon: Twitter, link: member.socialLinks?.twitter, label: "Twitter" }
              ].filter(({ link }) => link && link !== '#').map(({ icon: Icon, link, label }, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  title={label}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: `${color}15`, border: `1px solid ${color}40`, color: color }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ValueCard({ v, i }: { v: any; i: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  const Icon = iconMap[v.icon?.toLowerCase()] || Target;
  const color = "#38bdf8";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: i * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col sm:flex-row gap-3 sm:gap-3.5 items-start p-4 sm:p-5 rounded-2xl transition-all duration-300 cursor-default group overflow-hidden"
      style={{
        background: hovered
          ? "linear-gradient(135deg, rgba(12, 30, 68, 0.85) 0%, rgba(14, 165, 233, 0.12) 100%)"
          : "rgba(7, 20, 48, 0.72)",
        border: `1px solid ${hovered ? "rgba(56, 189, 248, 0.48)" : "rgba(56, 189, 248, 0.16)"}`,
        backdropFilter: "blur(16px)",
        boxShadow: hovered
          ? "0 12px 32px -8px rgba(37, 99, 235, 0.35), inset 0 0 20px rgba(56, 189, 248, 0.08)"
          : "0 4px 20px -10px rgba(0, 0, 0, 0.45)",
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(circle at 100% 0%, rgba(56, 189, 248, 0.15) 0%, transparent 70%)" }}
      />

      <motion.div
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
        style={{
          background: "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(14, 165, 233, 0.1) 100%)",
          border: `1px solid ${hovered ? "rgba(56, 189, 248, 0.65)" : "rgba(56, 189, 248, 0.32)"}`,
          boxShadow: hovered ? "0 0 18px rgba(56, 189, 248, 0.35)" : "0 0 12px rgba(37, 99, 235, 0.2)",
        }}
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <Icon size={18} className="sm:w-5 sm:h-5" style={{ color }} />
      </motion.div>
      <div className="relative z-10">
        <h4
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, color: "#f0f7ff" }}
          className="text-[14px] sm:text-[15px] leading-snug"
        >
          {v.title || v.label}
        </h4>
        <p className="text-[11px] sm:text-xs mt-1 leading-relaxed" style={{ color: "#8fb0d3", fontFamily: "Inter, sans-serif" }}>
          {v.description || v.desc}
        </p>
      </div>
    </motion.div>
  );
}

export function About() {
  const [aboutData, setAboutData] = useState<any>(null);
  const [journeyData, setJourneyData] = useState<any[]>([]);
  const [teamData, setTeamData] = useState<any[]>([]);
  const [techData, setTechData] = useState<any>(null);

  const defaultTeam = [
    {
      name: "Jasmin",
      role: "CEO & Founder",
      image: ceoImg,
      description: "Leading Jronix Software Solutions with a vision to build high-impact mobile apps, web platforms, and AI systems.",
      skills: ["Leadership", "Product Strategy", "AI & Software"],
      socialLinks: {},
    },
  ];
  const displayedTeam = teamData && teamData.length > 0 ? teamData : defaultTeam;

  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.error("Auto-play prevented", e));
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutRes, journeyRes, teamRes, techRes] = await Promise.all([
          apiClient.get('/about'),
          apiClient.get('/journey'),
          apiClient.get('/team'),
          apiClient.get('/tech'),
        ]);
        setAboutData(aboutRes.data);
        setJourneyData(journeyRes.data);
        setTeamData(teamRes.data);
        setTechData(techRes.data);
      } catch (error) {
        console.error("Error fetching about section data", error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <section id="about" className="py-14 md:py-24 relative overflow-hidden border-b border-gray-700/70">
        {/* Full-Width Our Story Background Image */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `url(${ourStoryBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Dark Overlay */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(2, 8, 26, 0.65) 0%, rgba(3, 12, 34, 0.52) 50%, rgba(2, 8, 26, 0.72) 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Heading ── */}
        <div ref={headingRef} className="text-center mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center justify-center gap-3 mb-8"
          >
            <div className="h-[1px] w-12 opacity-60" style={{ background: "linear-gradient(to right, transparent, var(--primary-accent))" }} />
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase px-5 py-2 rounded-full"
              style={{ color: "var(--primary-accent)", fontFamily: "Inter, sans-serif", background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <motion.span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--primary-accent)" }} animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} />
              {aboutData?.badge || "Who We Are"}
            </span>
            <div className="h-[1px] w-12 opacity-60" style={{ background: "linear-gradient(to left, transparent, var(--primary-accent))" }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "clamp(2.4rem, 6vw, 4.5rem)", color: "#e8f4ff", lineHeight: 1.05, letterSpacing: "-0.025em" }}
            dangerouslySetInnerHTML={{
              __html: aboutData?.title || `Built by Builders, <span style="background: linear-gradient(135deg, var(--primary-accent) 0%, #a78bfa 60%, #f472b6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; filter: drop-shadow(0 0 25px rgba(59,130,246,0.4));">For Builders</span>`
            }}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl mx-auto text-sm leading-relaxed"
            style={{ color: "#7aa8cc", fontFamily: "Inter, sans-serif" }}
          >
            {aboutData?.subtitle || "We are a Dhaka-based software agency obsessed with craft, speed, and results."}
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mx-auto mt-5 h-px w-36"
            style={{ background: "linear-gradient(90deg, transparent, var(--primary-accent), #a78bfa, transparent)", transformOrigin: "center" }}
          />
        </div>

        {/* ── Story + Values ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left — glowing blue-bordered showcase card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative pt-3"
          >
            {/* Floating Award Pill overlapping top-right border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, type: "spring" }}
              className="absolute -top-1 right-3 sm:right-6 z-20 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full max-w-[calc(100%-24px)]"
              style={{
                background: "linear-gradient(135deg, rgba(30, 24, 12, 0.92), rgba(18, 22, 34, 0.94))",
                border: "1px solid rgba(251, 191, 36, 0.55)",
                boxShadow: "0 0 22px rgba(251, 191, 36, 0.25)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Award size={14} className="shrink-0" style={{ color: "#fbbf24" }} />
              <span className="text-[11px] sm:text-xs font-medium truncate" style={{ color: "#fde68a", fontFamily: "Inter, sans-serif" }}>
                Your Trusted Agency 2026
              </span>
            </motion.div>

            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                height: 400,
                background: "radial-gradient(circle at 50% 45%, rgba(29, 78, 216, 0.28) 0%, rgba(4, 14, 38, 0.92) 72%)",
                border: "1px solid rgba(56, 189, 248, 0.45)",
                boxShadow: "0 0 38px rgba(37, 99, 235, 0.25), inset 0 0 28px rgba(56, 189, 248, 0.08)",
              }}
            >
              {/* Top & bottom subtle edge light flares */}
              <div
                className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[2px] z-20"
                style={{ background: "linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.95), transparent)" }}
              />
              <div
                className="pointer-events-none absolute bottom-0 left-1/4 right-1/4 h-[2px] z-20"
                style={{ background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.85), transparent)" }}
              />

              <video
                ref={videoRef}
                src={`${import.meta.env.BASE_URL}A_professional_D_logo_animati.mp4`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-90"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle at 50% 42%, rgba(3, 12, 34, 0.15) 0%, rgba(2, 10, 28, 0.72) 100%)",
                }}
              />

              {/* Bottom stat chips — responsive row so they never overlap on mobile */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex items-stretch justify-between gap-2.5 sm:gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 }}
                  className="flex-1 sm:flex-none flex items-center gap-2 sm:gap-3 px-2.5 py-2 sm:px-4 sm:py-3 rounded-xl min-w-0"
                  style={{
                    background: "rgba(6, 18, 45, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.28)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 8px 24px rgba(2, 8, 23, 0.55)",
                  }}
                >
                  <div
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(56, 189, 248, 0.12)", border: "1px solid rgba(56, 189, 248, 0.25)" }}
                  >
                    <Rocket size={15} className="sm:w-[18px] sm:h-[18px]" style={{ color: "#38bdf8" }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-lg sm:text-[22px] font-bold leading-none" style={{ fontFamily: "Rajdhani, sans-serif", color: "#38bdf8" }}>
                      {aboutData?.imageStats?.[0]?.value || "50+"}
                    </p>
                    <p className="text-[10px] sm:text-[11px] leading-tight mt-0.5" style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}>
                      {aboutData?.imageStats?.[0]?.label || "Projects Delivered"}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="flex-1 sm:flex-none flex items-center gap-2 sm:gap-3 px-2.5 py-2 sm:px-4 sm:py-3 rounded-xl min-w-0"
                  style={{
                    background: "rgba(6, 18, 45, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.28)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 8px 24px rgba(2, 8, 23, 0.55)",
                  }}
                >
                  <div
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(56, 189, 248, 0.12)", border: "1px solid rgba(56, 189, 248, 0.25)" }}
                  >
                    <Users size={15} className="sm:w-[18px] sm:h-[18px]" style={{ color: "#38bdf8" }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-lg sm:text-[22px] font-bold leading-none" style={{ fontFamily: "Rajdhani, sans-serif", color: "#38bdf8" }}>
                      {aboutData?.imageStats?.[1]?.value || "15+"}
                    </p>
                    <p className="text-[10px] sm:text-[11px] leading-tight mt-0.5" style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}>
                      {aboutData?.imageStats?.[1]?.label || "Clients Satisfied"}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right — story + values */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs mb-5"
              style={{
                background: "rgba(7, 20, 48, 0.8)",
                border: "1px solid rgba(56, 189, 248, 0.32)",
                color: "#e2e8f0",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span style={{ color: "#38bdf8", fontFamily: "JetBrains Mono, monospace", fontWeight: 700 }}>//</span>
              <span>{(aboutData?.storyTitle || "Our Story").replace(/^\/\/\s*/i, "")}</span>
            </div>

            <p className="text-lg sm:text-xl leading-relaxed mb-4 font-medium" style={{ color: "#f1f5f9", fontFamily: "Inter, sans-serif" }}>
              {(() => {
                const text = aboutData?.storyDescription || "Jronix was born in Dhaka with one purpose — to build digital products that genuinely move the needle. We partner with startups and enterprises to design, build, and launch apps, platforms, and AI systems that users love.";
                const parts = text.split(/(digital products)/i);
                return parts.map((part: string, idx: number) =>
                  part.toLowerCase() === "digital products" ? (
                    <span key={idx} style={{ color: "#38bdf8", fontWeight: 600 }}>{part}</span>
                  ) : (
                    <span key={idx}>{part}</span>
                  )
                );
              })()}
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "#8fb0d3", fontFamily: "Inter, sans-serif" }}>
              {aboutData?.mission || "Our mission is to deliver world-class software with transparency, speed, and care — for a better, smarter digital tomorrow."}
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {aboutData?.features?.map((v: any, i: number) => <ValueCard key={v.title} v={v} i={i} />)}
            </div>
          </motion.div>
        </div>

        </div>
      </section>

      {/* ── Journey & Team Section ── */}
      <section className="py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(5,12,26,0.3) 0%, rgba(5,12,26,0.6) 50%, rgba(5,12,26,0.3) 100%)" }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Timeline ── */}
        <div className="mb-12 md:mb-16">
          <div className="text-center mb-10 md:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs mb-4"
              style={{
                background: "rgba(6, 20, 51, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.35)",
                color: "#7dd3fc",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <Rocket size={13} style={{ color: "#38bdf8" }} />
              <span>Our Milestones</span>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "clamp(2.1rem, 4vw, 3rem)", color: "#ffffff", lineHeight: 1.1 }}
            >
              Our{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #3b82f6 0%, #38bdf8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Journey
              </span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-3 text-sm max-w-xl mx-auto"
              style={{ color: "#94a3b8", fontFamily: "Inter, sans-serif" }}
            >
              A timeline of our growth, achievements, and commitment to excellence.
            </motion.p>
            <div
              className="mx-auto mt-4 h-[2px] w-14 rounded-full"
              style={{ background: "linear-gradient(90deg, transparent, #38bdf8, transparent)", boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)" }}
            />
          </div>

          {/* Desktop & Tablet Timeline */}
          <div className="relative max-w-6xl mx-auto px-4 hidden md:block">
            {/* Glowing Horizontal Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[32px] left-4 right-4 h-[2px]"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.75) 15%, rgba(56, 189, 248, 0.85) 50%, rgba(56, 189, 248, 0.75) 85%, transparent)",
                boxShadow: "0 0 16px 2px rgba(56, 189, 248, 0.4)",
                transformOrigin: "left",
              }}
            />

            <div className="grid grid-cols-4 gap-5 relative z-10">
              {journeyData.slice(0, 4).map((m, i) => {
                const icons = [Rocket, Users, Award, Gem];
                const Icon = icons[i % icons.length];
                const palettes = [
                  { accent: "#38bdf8", border: "rgba(56, 189, 248, 0.55)", bg: "linear-gradient(145deg, rgba(14, 165, 233, 0.22) 0%, rgba(7, 20, 52, 0.88) 55%, rgba(4, 13, 36, 0.94) 100%)", glow: "rgba(56, 189, 248, 0.22)" },
                  { accent: "#a855f7", border: "rgba(168, 85, 247, 0.55)", bg: "linear-gradient(145deg, rgba(139, 92, 246, 0.24) 0%, rgba(16, 18, 54, 0.88) 55%, rgba(8, 12, 38, 0.94) 100%)", glow: "rgba(168, 85, 247, 0.22)" },
                  { accent: "#60a5fa", border: "rgba(96, 165, 250, 0.55)", bg: "linear-gradient(145deg, rgba(59, 130, 246, 0.22) 0%, rgba(9, 22, 56, 0.88) 55%, rgba(4, 13, 36, 0.94) 100%)", glow: "rgba(59, 130, 246, 0.22)" },
                  { accent: "#2dd4bf", border: "rgba(45, 212, 191, 0.55)", bg: "linear-gradient(145deg, rgba(20, 184, 166, 0.22) 0%, rgba(6, 30, 46, 0.88) 55%, rgba(4, 16, 32, 0.94) 100%)", glow: "rgba(45, 212, 191, 0.22)" },
                ];
                const theme = palettes[i % palettes.length];

                return (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="flex flex-col items-center group"
                  >
                    {/* Circle Node */}
                    <motion.div
                      className="w-16 h-16 rounded-full flex items-center justify-center relative"
                      style={{
                        background: "radial-gradient(circle, rgba(12, 34, 78, 0.95) 0%, rgba(4, 14, 38, 0.98) 100%)",
                        border: "2px solid #38bdf8",
                        boxShadow: "0 0 24px rgba(56, 189, 248, 0.5), inset 0 0 14px rgba(56, 189, 248, 0.25)",
                        backdropFilter: "blur(12px)",
                      }}
                      whileHover={{ scale: 1.07, boxShadow: "0 0 32px rgba(56, 189, 248, 0.75), inset 0 0 18px rgba(56, 189, 248, 0.35)" }}
                    >
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "15px", color: "#ffffff" }}>{m.year}</span>
                    </motion.div>

                    {/* Dotted Vertical Connector */}
                    <div className="h-6 border-l-2 border-dashed border-sky-400/60" />

                    {/* Gradient Milestone Card */}
                    <div
                      className="w-full p-5 rounded-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group-hover:-translate-y-1"
                      style={{
                        background: theme.bg,
                        border: `1px solid ${theme.border}`,
                        boxShadow: `0 10px 32px rgba(2, 8, 23, 0.65), 0 0 22px ${theme.glow}`,
                        backdropFilter: "blur(14px)",
                        minHeight: "205px",
                      }}
                    >
                      {/* Top subtle light highlight */}
                      <div
                        className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px]"
                        style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }}
                      />

                      <div>
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                          style={{
                            background: `${theme.accent}22`,
                            border: `1px solid ${theme.accent}55`,
                            boxShadow: `0 0 16px ${theme.glow}`,
                          }}
                        >
                          <Icon size={20} style={{ color: theme.accent }} />
                        </div>

                        <h4 className="font-bold text-white text-base leading-snug mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
                          {m.title || m.label}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed text-left" style={{ fontFamily: "Inter, sans-serif" }}>
                          {m.description || m.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-3">
                        <span
                          className="w-8 h-[3px] rounded-full"
                          style={{ background: theme.accent, boxShadow: `0 0 10px ${theme.accent}` }}
                        />
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5"
                          style={{
                            border: `1px solid ${theme.border}`,
                            background: `${theme.accent}15`,
                            color: theme.accent,
                          }}
                        >
                          <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile Vertical Timeline */}
          <div className="md:hidden relative px-4 mt-4">
            <div className="absolute top-0 bottom-0 left-[39px] w-[2px] bg-gradient-to-b from-transparent via-sky-400/50 to-transparent" style={{ boxShadow: "0 0 15px rgba(56, 189, 248, 0.35)" }} />
            <div className="space-y-6 relative z-10">
              {journeyData.slice(0, 4).map((m, i) => {
                const icons = [Rocket, Users, Award, Gem];
                const Icon = icons[i % icons.length];
                const palettes = [
                  { accent: "#38bdf8", border: "rgba(56, 189, 248, 0.5)", bg: "linear-gradient(145deg, rgba(14, 165, 233, 0.2) 0%, rgba(7, 20, 52, 0.9) 100%)" },
                  { accent: "#a855f7", border: "rgba(168, 85, 247, 0.5)", bg: "linear-gradient(145deg, rgba(139, 92, 246, 0.22) 0%, rgba(16, 18, 54, 0.9) 100%)" },
                  { accent: "#60a5fa", border: "rgba(96, 165, 250, 0.5)", bg: "linear-gradient(145deg, rgba(59, 130, 246, 0.2) 0%, rgba(9, 22, 56, 0.9) 100%)" },
                  { accent: "#2dd4bf", border: "rgba(45, 212, 191, 0.5)", bg: "linear-gradient(145deg, rgba(20, 184, 166, 0.2) 0%, rgba(6, 30, 46, 0.9) 100%)" },
                ];
                const theme = palettes[i % palettes.length];
                return (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-4 relative"
                  >
                    <motion.div
                      className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center relative mt-1"
                      style={{
                        background: "radial-gradient(circle, rgba(12, 34, 78, 0.95) 0%, rgba(4, 14, 38, 0.98) 100%)",
                        border: "2px solid #38bdf8",
                        boxShadow: "0 0 20px rgba(56, 189, 248, 0.4)",
                      }}
                    >
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "13px", color: "#ffffff" }}>{m.year}</span>
                    </motion.div>

                    <div
                      className="flex-1 p-5 rounded-2xl"
                      style={{
                        background: theme.bg,
                        border: `1px solid ${theme.border}`,
                        boxShadow: "0 8px 28px rgba(2, 8, 23, 0.55)",
                        backdropFilter: "blur(12px)",
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2.5">
                        <div
                          className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center"
                          style={{ background: `${theme.accent}22`, border: `1px solid ${theme.accent}50` }}
                        >
                          <Icon size={16} style={{ color: theme.accent }} />
                        </div>
                        <h4 className="font-bold text-base text-white leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
                          {m.title || m.label}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed text-left" style={{ fontFamily: "Inter, sans-serif" }}>
                        {m.description || m.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        </div>
      </section>

      {/* ── Leadership / The Minds Behind JRonix (Divided Full-Width Section) ── */}
      <section className="py-14 md:py-24 relative overflow-hidden border-t border-b border-gray-700/70">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `url(${ourStoryBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Overlay matching Our Story section */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(2, 8, 26, 0.65) 0%, rgba(3, 12, 34, 0.52) 50%, rgba(2, 8, 26, 0.72) 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-12"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs mb-4"
              style={{
                background: "rgba(6, 20, 51, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.35)",
                color: "#7dd3fc",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <Users size={13} style={{ color: "#38bdf8" }} />
              <span>Our Leadership</span>
            </div>

            <h3
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                color: "#ffffff",
                lineHeight: 1.15,
              }}
            >
              The <span style={{ color: "#38bdf8" }}>Minds</span> Behind JRonix
            </h3>
            <p
              className="mt-3 text-sm max-w-xl mx-auto leading-relaxed"
              style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
            >
              Passionate, skilled, and driven by innovation — meet the leader who turns ideas into powerful digital solutions.
            </p>
            <div
              className="mx-auto mt-4 h-[2px] w-16 rounded-full"
              style={{
                background: "linear-gradient(90deg, transparent, #38bdf8, transparent)",
                boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)",
              }}
            />
          </motion.div>

          {/* Responsive Leadership Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto rounded-3xl relative overflow-hidden p-5 sm:p-7 md:p-8"
            style={{
              background: "linear-gradient(135deg, rgba(6, 18, 48, 0.88) 0%, rgba(4, 12, 34, 0.94) 100%)",
              border: "1px solid rgba(56, 189, 248, 0.55)",
              boxShadow: "0 0 42px rgba(37, 99, 235, 0.28), inset 0 0 28px rgba(56, 189, 248, 0.08)",
              backdropFilter: "blur(18px)",
            }}
          >
            {/* Top & Bottom subtle cyan light flares */}
            <div
              className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[2px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.95), transparent)" }}
            />
            <div
              className="pointer-events-none absolute bottom-0 left-1/4 right-1/4 h-[2px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.85), transparent)" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6 md:gap-8 items-center">
              {/* Left: CEO Photo Card */}
              <div className="relative mx-auto w-full max-w-[260px] md:max-w-none aspect-square md:h-[250px] rounded-2xl overflow-hidden border border-sky-400/35 shadow-lg">
                <img
                  src={ceoImg}
                  alt="Jasmin Ara Mim - CEO of JRonix"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(2, 8, 26, 0.65) 0%, transparent 45%)" }}
                />
                <div
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "rgba(4, 12, 32, 0.88)",
                    border: "1px solid rgba(251, 191, 36, 0.5)",
                    color: "#ffffff",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <Crown size={13} style={{ color: "#fbbf24" }} />
                  <span>CEO</span>
                </div>
              </div>

              {/* Right: Bio & Highlights */}
              <div className="text-left">
                <div className="flex items-center gap-2 flex-wrap mb-2.5">
                  <h4
                    className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {teamData?.[0]?.name || "Jasmin Ara Mim"}
                  </h4>
                  <BadgeCheck size={22} className="text-sky-400 shrink-0" />
                </div>

                <div
                  className="inline-block px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white mb-4"
                  style={{
                    background: "linear-gradient(90deg, rgba(14, 165, 233, 0.85), rgba(37, 99, 235, 0.85))",
                    boxShadow: "0 4px 16px rgba(14, 165, 233, 0.3)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {teamData?.[0]?.role || "CEO & Web Development Expert at JRonix"}
                </div>

                <div className="h-px w-full bg-white/10 mb-4" />

                <p
                  className="text-xs sm:text-sm leading-relaxed mb-5"
                  style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
                >
                  {teamData?.[0]?.description ||
                    teamData?.[0]?.bio ||
                    "Jasmin Ara Mim is the CEO of JRonix, specializing in modern web development and digital solutions. With a passion for technology, creativity, and innovation, she leads the team in building high-quality websites, scalable web applications, and business-focused digital experiences."}
                </p>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-5 pt-4 border-t border-white/10">
                  {[
                    { icon: Code2, label: "Web Development" },
                    { icon: Lightbulb, label: "Innovation" },
                    { icon: Handshake, label: "Leadership" },
                    { icon: Rocket, label: "Growth" },
                  ].map((item) => {
                    const CapIcon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-2">
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            background: "rgba(56, 189, 248, 0.12)",
                            border: "1px solid rgba(56, 189, 248, 0.3)",
                          }}
                        >
                          <CapIcon size={14} className="text-sky-300" />
                        </span>
                        <span className="text-xs text-slate-200 font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Team Members (if any beyond CEO) */}
          {teamData && teamData.length > 1 && (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6 mt-10">
              {teamData.slice(1).map((member, i) => (
                <TeamCard key={member.name} member={member} index={i + 1} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Tech Stack Section ── */}
      <section className="py-12 md:py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Tech Stack ── */}
        <div className="relative">
          {/* Marquee CSS */}
          <style>{`
            @keyframes marquee-ltr {
              0%   { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes marquee-rtl {
              0%   { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .marquee-ltr { animation: marquee-ltr 28s linear infinite; }
            .marquee-rtl { animation: marquee-rtl 22s linear infinite; }
            .marquee-track { display: flex; width: max-content; }
            .marquee-wrap {
              overflow: hidden;
              mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
              -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            }
            .marquee-track:hover .marquee-ltr,
            .marquee-track:hover .marquee-rtl {
              animation-play-state: paused;
            }
          `}</style>

          {/* Ambient background glow for Tech Stack */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[240px] bg-blue-600/15 rounded-full blur-[90px] pointer-events-none -z-10" />

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 opacity-60" style={{ background: "linear-gradient(to right, transparent, #38bdf8)" }} />
              <span
                className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full text-[11px] font-semibold tracking-widest uppercase"
                style={{
                  color: "#7dd3fc",
                  fontFamily: "Inter, sans-serif",
                  background: "rgba(6, 20, 51, 0.85)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                }}
              >
                <Rocket size={13} style={{ color: "#38bdf8" }} />
                <span>{techData?.badge || "Technologies We Master"}</span>
              </span>
              <div className="h-[1px] w-12 opacity-60" style={{ background: "linear-gradient(to left, transparent, #38bdf8)" }} />
            </div>

            <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "clamp(2.1rem, 4vw, 3rem)", color: "#ffffff", lineHeight: 1.15 }}>
              {(() => {
                const title = techData?.title || "Our Tech Arsenal";
                if (title.toLowerCase().includes("tech arsenal")) {
                  const prefix = title.replace(/tech arsenal/i, "").trim();
                  return (
                    <>
                      {prefix ? `${prefix} ` : "Our "}
                      <span
                        style={{
                          background: "linear-gradient(90deg, #3b82f6 0%, #38bdf8 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        Tech Arsenal
                      </span>
                    </>
                  );
                }
                return (
                  <>
                    {title}{" "}
                    <span
                      style={{
                        background: "linear-gradient(90deg, #3b82f6 0%, #38bdf8 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Tech Arsenal
                    </span>
                  </>
                );
              })()}
            </h3>
            <p className="mt-3 text-xs sm:text-sm max-w-md mx-auto px-4 leading-relaxed" style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}>
              Battle-tested tools and technologies we use to build world-class digital products.
            </p>
            <div
              className="mx-auto mt-4 h-[2px] w-16 rounded-full"
              style={{
                background: "linear-gradient(90deg, transparent, #38bdf8, transparent)",
                boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)",
              }}
            />
          </motion.div>

          {/* Tech Cards Marquee — Left to Right */}
          {(() => {
            const techColors: Record<string, { color: string; iconUrl: string; emoji: string }> = {
              Flutter: { color: "#38bdf8", iconUrl: "https://cdn.simpleicons.org/flutter/38bdf8", emoji: "🐦" },
              React: { color: "#61dafb", iconUrl: "https://cdn.simpleicons.org/react/61dafb", emoji: "⚛️" },
              "Next.js": { color: "#a855f7", iconUrl: "https://cdn.simpleicons.org/nextdotjs/ffffff", emoji: "▲" },
              Python: { color: "#60a5fa", iconUrl: "https://cdn.simpleicons.org/python/ffd43b", emoji: "🐍" },
              FastAPI: { color: "#2dd4bf", iconUrl: "https://cdn.simpleicons.org/fastapi/2dd4bf", emoji: "⚡" },
              Firebase: { color: "#fbbf24", iconUrl: "https://cdn.simpleicons.org/firebase/fbbf24", emoji: "🔥" },
              WordPress: { color: "#38bdf8", iconUrl: "https://cdn.simpleicons.org/wordpress/38bdf8", emoji: "📝" },
              Figma: { color: "#f472b6", iconUrl: "https://cdn.simpleicons.org/figma/f472b6", emoji: "🎨" },
              AWS: { color: "#fb923c", iconUrl: "https://cdn.simpleicons.org/amazonwebservices/fb923c", emoji: "☁️" },
              Docker: { color: "#3b82f6", iconUrl: "https://cdn.simpleicons.org/docker/38bdf8", emoji: "🐳" },
              PostgreSQL: { color: "#60a5fa", iconUrl: "https://cdn.simpleicons.org/postgresql/60a5fa", emoji: "🐘" },
              MongoDB: { color: "#34d399", iconUrl: "https://cdn.simpleicons.org/mongodb/34d399", emoji: "🍃" },
              appstore: { color: "#818cf8", iconUrl: "https://cdn.simpleicons.org/appstore/38bdf8", emoji: "🍎" },
              "Google play store": { color: "#34d399", iconUrl: "https://cdn.simpleicons.org/googleplay/34d399", emoji: "▶️" },
            };
            const defaultColors = ["#38bdf8","#61dafb","#a855f7","#60a5fa","#2dd4bf","#fbbf24","#38bdf8","#f472b6","#fb923c","#3b82f6","#60a5fa","#34d399","#818cf8","#34d399"];
            const technologies: string[] = techData?.technologies || ["MongoDB","appstore","Google play store","Flutter","React","Next.js","Python","FastAPI","Firebase","WordPress","Figma","AWS","Docker","PostgreSQL"];
            const doubled = [...technologies, ...technologies];

            const TechCard = ({ tech, i }: { tech: string; i: number }) => {
              const info = techColors[tech] || { color: defaultColors[i % defaultColors.length], iconUrl: "", emoji: "💡" };
              return (
                <div
                  className="group relative flex flex-col items-center justify-center gap-3 p-4 sm:p-5 rounded-2xl cursor-default text-center mx-2 shrink-0 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
                  style={{
                    width: 130,
                    height: 130,
                    background: `linear-gradient(160deg, ${info.color}26 0%, rgba(6, 18, 48, 0.92) 55%, rgba(4, 12, 32, 0.96) 100%)`,
                    border: `1px solid ${info.color}55`,
                    boxShadow: `0 10px 28px rgba(2, 8, 23, 0.65), 0 0 18px ${info.color}1a`,
                    backdropFilter: "blur(14px)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl relative z-10 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${info.color}28, ${info.color}10)`,
                      border: `1px solid ${info.color}50`,
                      boxShadow: `0 0 16px ${info.color}28`,
                    }}
                  >
                    {info.iconUrl ? (
                      <img
                        src={info.iconUrl}
                        alt={tech}
                        className="w-7 h-7 object-contain"
                        loading="lazy"
                      />
                    ) : (
                      info.emoji
                    )}
                  </div>
                  <span
                    className="text-xs font-semibold relative z-10 text-white leading-tight line-clamp-2"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {tech}
                  </span>
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-10 group-hover:w-3/4 rounded-full transition-all duration-300"
                    style={{ background: `linear-gradient(90deg, transparent, ${info.color}, transparent)` }}
                  />
                </div>
              );
            };

            return (
              <div className="marquee-wrap mb-8">
                <div className="marquee-track py-2">
                  <div className="marquee-ltr flex">
                    {doubled.map((tech, i) => <TechCard key={`tech-${i}`} tech={tech} i={i} />)}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Unified Glowing Stats Pill Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto rounded-2xl relative overflow-hidden px-4 sm:px-6 py-4 sm:py-5"
            style={{
              background: "linear-gradient(135deg, rgba(6, 20, 52, 0.88) 0%, rgba(4, 13, 36, 0.94) 100%)",
              border: "1px solid rgba(56, 189, 248, 0.45)",
              boxShadow: "0 12px 36px rgba(2, 8, 23, 0.7), 0 0 28px rgba(37, 99, 235, 0.22), inset 0 0 20px rgba(56, 189, 248, 0.08)",
              backdropFilter: "blur(16px)",
            }}
          >
            <div
              className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[1.5px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.9), transparent)" }}
            />
            <div
              className="pointer-events-none absolute bottom-0 left-1/4 right-1/4 h-[1.5px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.8), transparent)" }}
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-2">
              {[
                { label: "Happy Clients", value: "30+", color: "#a855f7", icon: Users },
                { label: "Countries Served", value: "5+", color: "#34d399", icon: Globe2 },
                { label: "Team Members", value: "10+", color: "#38bdf8", icon: Users },
                { label: "Technologies", value: `${techData?.technologies?.length || 14}+`, color: "#f472b6", icon: Rocket },
                { label: "Years Experience", value: "3+", color: "#fbbf24", icon: Calendar },
                { label: "Projects Delivered", value: "50+", color: "#2dd4bf", icon: ShieldCheck },
              ].map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className={`flex items-center justify-center gap-3 px-2 py-1 ${
                      idx > 0 ? "lg:border-l lg:border-white/10" : ""
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${stat.color}1a`,
                        border: `1px solid ${stat.color}45`,
                        boxShadow: `0 0 12px ${stat.color}20`,
                      }}
                    >
                      <StatIcon size={18} style={{ color: stat.color }} />
                    </div>
                    <div className="text-left">
                      <div
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontWeight: 700,
                          fontSize: "1.15rem",
                          color: "#ffffff",
                          lineHeight: 1.1,
                        }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-[11px] whitespace-nowrap mt-0.5" style={{ color: "#94a3b8", fontFamily: "Inter, sans-serif" }}>
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
    </>
  );
}
