import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { Target, Zap, Users, Globe2, Award, Github, Linkedin, Twitter, Lightbulb, Cpu, Rocket, ArrowRight, Gem, Crown, BadgeCheck, Code2, Handshake, Calendar, ShieldCheck, ChevronLeft, ChevronRight, Briefcase, Mail } from "lucide-react";
import apiClient from "../../api/client";
import sectionNeonBg from "../../imports/section_neon_bg.jpg";
import servicesJourneyBg from "../../imports/services_journey_bg.jpg";
import ceoImg from "../../imports/CEO.jpeg";
import logoRoundImg from "../../imports/logo_round.jpg";
import logoHeaderImg from "../../imports/logo_header_footer_transparent.png";
import { APP_COLORS } from "../../core/appColor";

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

  const accentColors = ["var(--primary-accent)", "#e4e4e7", "#34d399", "#ff7a00"];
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
        {/* â”€â”€ FRONT â”€â”€ */}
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
              {(member.description || member.bio || "").slice(0, 70)}{(member.description || member.bio || "").length > 70 ? "â€¦" : ""}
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
            hover for more â€º
          </motion.div>
        </div>

        {/* â”€â”€ BACK â”€â”€ */}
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
                  âœ“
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

function HangingIdCard({ member, index }: { member: any; index: number }) {
  const [hovered, setHovered] = useState(false);

  const role = member.role || "Team Member";
  const isExecutive = /ceo|cto|founder|chief|director/i.test(role) || index === 0;
  const isCeo = /ceo|founder/i.test(role) || index === 0;
  const memberImage = isCeo
    ? ceoImg
    : member.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name || "Jronix")}&background=e4e4e7&color=09090b&size=320&bold=true`;

  const idCode = `JRX-00${index + 1}`;
  const emailHandle = (member.name || "team")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "");
  const email = member.email || `${emailHandle}@jronix.com`;
  const joinDate = member.joinDate || (isCeo ? "01 Jan 2022" : "01 Jan 2025");

  return (
    <div className="shrink-0 flex flex-col items-center select-none pt-1">
      {/* Lanyard Strap with Jronix Round Logo + Silver Clip */}
      <div className="flex flex-col items-center pointer-events-none relative z-20">
        <div
          className="w-10 h-11 flex items-center justify-center rounded-b-sm shadow-md"
          style={{
            background: "linear-gradient(180deg, #120922 0%, #1d1233 100%)",
            borderLeft: "1px solid rgba(255,255,255,0.12)",
            borderRight: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <img
            src={logoRoundImg}
            alt="Jronix Lanyard"
            className="w-6 h-6 rounded-full object-contain mix-blend-screen"
          />
        </div>
        {/* Silver Wire Loop */}
        <div className="w-7 h-2.5 border-2 border-zinc-300 rounded-b-md -mt-0.5" />
        {/* Silver Metal Clasp */}
        <div
          className="w-5 h-5 rounded-sm -mt-1 -mb-3 relative z-30 shadow-md"
          style={{
            background: "linear-gradient(180deg, #f4f4f5 0%, #a1a1aa 60%, #71717a 100%)",
          }}
        />
      </div>

      {/* Hanging ID Card (Front Side Only) */}
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{
          rotate: hovered ? -1.4 : 0,
          y: hovered ? -5 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        style={{ transformOrigin: "top center" }}
        className="relative w-[310px] sm:w-[350px] h-[490px] sm:h-[515px] rounded-2xl overflow-hidden flex flex-col justify-between p-6 shadow-2xl"
      >
        {/* Dark Base */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(170deg, #141418 0%, #09090b 52%, #18181b 100%)",
            border: isExecutive
              ? "1.5px solid rgba(236, 72, 153, 0.55)"
              : "1px solid rgba(255, 255, 255, 0.14)",
            borderRadius: "1rem",
          }}
        />

        {/* Branded Purple-Magenta-Gold Corner & Bottom Waves */}
        <svg
          viewBox="0 0 300 455"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <defs>
            <linearGradient id={`waveTop-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id={`waveBot-${index}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#ec4899" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* Top-left purple wave */}
          <path d="M0,0 L120,0 C75,35 35,55 0,95 Z" fill={`url(#waveTop-${index})`} opacity="0.65" />
          {/* Top-right gold/magenta accent */}
          <path d="M210,0 L300,0 L300,85 C265,45 245,22 210,0 Z" fill="#ec4899" opacity="0.55" />
          {/* Bottom sweeping wave */}
          <path d="M0,385 C95,365 185,435 300,390 L300,455 L0,455 Z" fill={`url(#waveBot-${index})`} opacity="0.82" />
          <path d="M0,410 C110,395 205,445 300,415 L300,455 L0,455 Z" fill="#09090b" opacity="0.45" />
        </svg>

        {/* Top Punch-Hole Slot + Horizontal Jronix Logo */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-2.5 rounded-full bg-[#05020a] border border-white/20 mb-3" />
          <img
            src={logoHeaderImg}
            alt="Jronix Software Solutions"
            className="h-9 w-auto object-contain mix-blend-screen"
          />
        </div>

        {/* Centered Portrait with Purple-Magenta-Gold Border */}
        <div className="relative z-10 flex justify-center my-2">
          <div
            className="p-[2.5px] rounded-2xl shadow-lg"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #ec4899 55%, #ff7a00 100%)",
            }}
          >
            <div className="w-32 h-32 rounded-[13px] overflow-hidden bg-zinc-200">
              <img
                src={memberImage}
                alt={member.name}
                draggable={false}
                className="w-full h-full object-cover object-top transition-transform duration-500"
                style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
              />
            </div>
          </div>
        </div>

        {/* Name & Role */}
        <div className="relative z-10 text-center">
          <h4
            className="text-xl font-bold text-white tracking-tight truncate"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {member.name}
          </h4>
          <p
            className="text-xs text-zinc-200 mt-0.5 truncate"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {role}
          </p>
          <div
            className="mx-auto mt-3 h-[1.5px] w-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #7c3aed, #ec4899, #ff7a00)",
            }}
          />
        </div>

        {/* Bottom Info Rows + Crisp QR Code */}
        <div className="relative z-10 flex items-end justify-between gap-2 pt-2">
          <div className="space-y-1.5 text-[11px] text-white/95 min-w-0" style={{ fontFamily: "Inter, sans-serif" }}>
            <div className="flex items-center gap-2">
              <Briefcase size={12} className="text-white/80 shrink-0" />
              <span className="truncate">ID : {idCode}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={12} className="text-white/80 shrink-0" />
              <span className="truncate">{email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={12} className="text-white/80 shrink-0" />
              <span className="truncate">{joinDate}</span>
            </div>
          </div>

          {/* Crisp Mini QR Badge */}
          <div className="w-11 h-11 rounded-md bg-white p-1 shrink-0 shadow">
            <svg viewBox="0 0 21 21" className="w-full h-full fill-zinc-950">
              <rect x="0" y="0" width="7" height="7" />
              <rect x="1" y="1" width="5" height="5" fill="#fff" />
              <rect x="2" y="2" width="3" height="3" />
              <rect x="14" y="0" width="7" height="7" />
              <rect x="15" y="1" width="5" height="5" fill="#fff" />
              <rect x="16" y="2" width="3" height="3" />
              <rect x="0" y="14" width="7" height="7" />
              <rect x="1" y="15" width="5" height="5" fill="#fff" />
              <rect x="2" y="16" width="3" height="3" />
              <rect x="9" y="2" width="2" height="2" />
              <rect x="10" y="6" width="2" height="3" />
              <rect x="8" y="10" width="4" height="2" />
              <rect x="14" y="10" width="3" height="2" />
              <rect x="9" y="14" width="2" height="4" />
              <rect x="13" y="14" width="3" height="2" />
              <rect x="17" y="16" width="4" height="4" />
              <rect x="13" y="18" width="2" height="3" />
            </svg>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ValueCard({ v, i }: { v: any; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  const Icon = iconMap[v.icon?.toLowerCase()] || Target;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: i * 0.06 }}
      className="flex items-start gap-3.5 p-4 rounded-xl transition-colors duration-200 hover:bg-white/[0.04]"
      style={{
        background: "#141418",
        border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
        style={{
          background: "rgba(255, 255, 255, 0.06)",
          border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
        }}
      >
        <Icon size={17} style={{ color: "#ec4899" }} />
      </div>
      <div>
        <h4
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, color: "#ffffff" }}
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
  const baseTeam = teamData && teamData.length > 0 ? teamData : defaultTeam;
  const jasminOnly = baseTeam.filter((m: any) => /jasmin/i.test(m.name || ""));
  const displayedTeam = jasminOnly.length > 0 ? [jasminOnly[0]] : [baseTeam[0]];

  const idRailRef = useRef<HTMLDivElement>(null);
  const scrollIdRail = (dir: number) => {
    if (idRailRef.current) {
      idRailRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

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
      <section
        id="about"
        className="py-20 md:py-28 relative overflow-hidden border-b border-pink-500/20"
        style={{ backgroundColor: "transparent" }}
      >
        <div className="max-w-[1520px] mx-auto px-6 relative z-10">

          {/* â”€â”€ Clean Editorial Heading â”€â”€ */}
          <div ref={headingRef} className="text-center mb-14 md:mb-16">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
            >
              {aboutData?.badge || "Who We Are"}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 }}
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2.1rem, 4.2vw, 3.25rem)",
                color: "#ffffff",
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
              }}
            >
              Built by Builders,{" "}
              <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>For Builders</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 }}
              className="mt-3.5 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
              style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}
            >
              {aboutData?.subtitle || "We are a Dhaka-based software agency obsessed with craft, speed, and results."}
            </motion.p>
          </div>

          {/* â”€â”€ Story + Values â”€â”€ */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left â€” Unobstructed Clean Video Frame + Minimal Metrics Below */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 flex flex-col gap-4"
            >
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  height: 390,
                  background: "#09090b",
                  border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
                }}
              >
                <video
                  ref={videoRef}
                  src={`${import.meta.env.BASE_URL}jronix_brand_loop.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clean stats row cleanly separated below the video */}
              <div
                className="grid grid-cols-3 rounded-xl overflow-hidden"
                style={{
                  background: "#141418",
                  border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
                }}
              >
                <div className="px-4 py-3.5 border-r border-pink-500/20">
                  <p className="text-lg sm:text-xl font-bold text-white leading-none" style={{ fontFamily: "Inter, sans-serif" }}>
                    {aboutData?.imageStats?.[0]?.value || "50+"}
                  </p>
                  <p className="text-[11px] mt-1 truncate" style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}>
                    {aboutData?.imageStats?.[0]?.label || "Projects Delivered"}
                  </p>
                </div>
                <div className="px-4 py-3.5 border-r border-pink-500/20">
                  <p className="text-lg sm:text-xl font-bold text-white leading-none" style={{ fontFamily: "Inter, sans-serif" }}>
                    {aboutData?.imageStats?.[1]?.value || "15+"}
                  </p>
                  <p className="text-[11px] mt-1 truncate" style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}>
                    {aboutData?.imageStats?.[1]?.label || "Countries Served"}
                  </p>
                </div>
                <div className="px-4 py-3.5 flex items-center gap-2">
                  <Award size={16} className="shrink-0" style={{ color: "#ec4899" }} />
                  <p className="text-[11px] font-medium text-white/90 leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
                    Trusted Agency 2026
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right â€” Clear Editorial Story + Clean 2x2 Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <p
                className="text-xs font-semibold tracking-[0.16em] uppercase mb-3"
                style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}
              >
                {(aboutData?.storyTitle || "Our Story").replace(/^\/\/\s*/i, "")}
              </p>

              <p className="text-lg sm:text-[21px] leading-[1.6] mb-4 font-medium text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                {(() => {
                  const text = aboutData?.storyDescription || "Jronix was born in Dhaka with one purpose â€” to build digital products that genuinely move the needle. We partner with startups and enterprises to design, build, and launch apps, platforms, and AI systems that users love.";
                  const parts = text.split(/(digital products)/i);
                  return parts.map((part: string, idx: number) =>
                    part.toLowerCase() === "digital products" ? (
                      <span
                        key={idx}
                        style={{
                          color: "#ec4899",
                          fontWeight: 700,
                        }}
                      >
                        {part}
                      </span>
                    ) : (
                      <span key={idx}>{part}</span>
                    )
                  );
                })()}
              </p>
              <p className="text-sm leading-relaxed mb-7" style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}>
                {aboutData?.mission || "Our mission: deliver world-class software with transparency, speed, and care. Every line of code we write is a commitment to your growth."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {aboutData?.features?.map((v: any, i: number) => <ValueCard key={v.title} v={v} i={i} />)}
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Journey & Team Section */}
      <section className="py-16 md:py-24 relative overflow-hidden" style={{ backgroundColor: "#09090b" }}>
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url(${servicesJourneyBg})` }}
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 9, 11, 0.8) 0%, rgba(9, 9, 11, 0.8) 50%, rgba(9, 9, 11, 0.8) 100%)",
          }}
        />
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">

          {/* Clean Editorial Timeline Header */}
          <div className="mb-12 md:mb-16">
            <div className="text-center mb-10 md:mb-14">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
              >
                Our Milestones
              </motion.p>

              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", lineHeight: 1.12 }}
              >
                Our <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Journey</span>
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 }}
                className="mt-3 text-sm max-w-xl mx-auto"
                style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}
              >
                A timeline of our growth, achievements, and commitment to excellence.
              </motion.p>
            </div>

            {/* Desktop & Tablet Hanging-by-Thread Timeline */}
            <div className="relative max-w-[1440px] mx-auto px-2 hidden md:block">
              <div className="absolute top-[18px] left-6 right-6 h-[1px] bg-white/15" />

              <div
                className="grid gap-5 relative z-10"
                style={{
                  gridTemplateColumns: `repeat(${Math.max(1, journeyData.length)}, minmax(0, 1fr))`,
                }}
              >
                {journeyData.map((m, i) => {
                  const icons = [Rocket, Users, Award, Gem, Crown];
                  const Icon = icons[i % icons.length];
                  const isLatest = m.year === "2026" || i === journeyData.length - 1;
                  const threadHeights = [36, 56, 40, 62, 36];
                  const threadH = threadHeights[i % threadHeights.length];

                  return (
                    <motion.div
                      key={`${m.year}-${i}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex flex-col items-center"
                    >
                      {/* Crisp Year Node on Rail */}
                      <div
                        className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider"
                        style={{
                          background: isLatest ? "#1c1608" : "#141418",
                          border: isLatest
                            ? "1px solid rgba(236, 72, 153, 0.55)"
                            : "1px solid rgba(255, 255, 255, 0.16)",
                          color: isLatest ? "#ff7a00" : "#ffffff",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {m.year}
                      </div>

                      {/* Hanging Thread + Card Swing Wrapper */}
                      <motion.div
                        whileHover={{ rotate: -1, y: -2 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        style={{ transformOrigin: "top center" }}
                        className="w-full flex flex-col items-center"
                      >
                        <div
                          className="w-[1px]"
                          style={{
                            height: threadH,
                            background: isLatest
                              ? "rgba(236, 72, 153, 0.45)"
                              : "rgba(255, 255, 255, 0.22)",
                          }}
                        />
                        <div
                          className="w-2 h-2 rounded-full -mb-1 relative z-20"
                          style={{
                            background: isLatest ? "#ec4899" : "#a1a1aa",
                          }}
                        />

                        {/* Clean Matte Milestone Card (Zero Glow) */}
                        <div
                          className="w-full p-5 rounded-xl flex flex-col justify-between transition-colors duration-200 hover:bg-[#180d30]"
                          style={{
                            background: isLatest ? "#14120e" : "#141418",
                            border: isLatest
                              ? "1px solid rgba(236, 72, 153, 0.35)"
                              : "1px solid rgba(255, 255, 255, 0.09)",
                            minHeight: "205px",
                          }}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-4">
                              <div
                                className="w-9 h-9 rounded-lg flex items-center justify-center"
                                style={{
                                  background: isLatest
                                    ? "rgba(236, 72, 153, 0.12)"
                                    : "rgba(255, 255, 255, 0.05)",
                                  border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
                                }}
                              >
                                <Icon
                                  size={17}
                                  style={{ color: isLatest ? "#ec4899" : "#d4d4d8" }}
                                />
                              </div>
                              <span className="text-[11px] font-mono text-zinc-500">
                                0{i + 1}
                              </span>
                            </div>

                            <h4
                              className="font-semibold text-white text-[15px] leading-snug mb-2"
                              style={{ fontFamily: "Inter, sans-serif" }}
                            >
                              {m.title || m.label}
                            </h4>
                            <p
                              className="text-xs leading-relaxed text-left"
                              style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}
                            >
                              {m.description || m.desc}
                            </p>
                          </div>

                          <div className="pt-3 mt-4 border-t border-pink-500/20 flex items-center justify-between">
                            <span
                              className="text-[11px] font-medium"
                              style={{
                                color: isLatest ? "#ec4899" : "#71717a",
                                fontFamily: "Inter, sans-serif",
                              }}
                            >
                              {m.year}
                            </span>
                            <ArrowRight
                              size={13}
                              style={{ color: isLatest ? "#ec4899" : "#71717a" }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Vertical Timeline (Clean, Zero Glow) */}
            <div className="md:hidden relative px-2 mt-4">
              <div className="absolute top-0 bottom-0 left-[31px] w-[1px] bg-white/15" />
              <div className="space-y-5 relative z-10">
                {journeyData.map((m, i) => {
                  const isLatest = m.year === "2026" || i === journeyData.length - 1;
                  return (
                    <motion.div
                      key={`${m.year}-${i}`}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex gap-4 relative"
                    >
                      <div
                        className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center relative mt-1"
                        style={{
                          background: isLatest ? "#1c1608" : "#141418",
                          border: isLatest
                            ? "1px solid rgba(236, 72, 153, 0.55)"
                            : "1px solid rgba(255, 255, 255, 0.16)",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 700,
                            fontSize: "12px",
                            color: isLatest ? "#ff7a00" : "#ffffff",
                          }}
                        >
                          {m.year}
                        </span>
                      </div>

                      <div
                        className="flex-1 p-5 rounded-xl"
                        style={{
                          background: isLatest ? "#14120e" : "#141418",
                          border: isLatest
                            ? "1px solid rgba(236, 72, 153, 0.35)"
                            : "1px solid rgba(255, 255, 255, 0.09)",
                        }}
                      >
                        <h4 className="font-semibold text-white text-base mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                          {m.title || m.label}
                        </h4>
                        <p className="text-xs leading-relaxed" style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}>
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

      {/* ── Leadership / The Minds Behind JRonix (Clean Hanging ID Card System) ── */}
      <section className="py-16 md:py-24 relative overflow-hidden border-t border-b border-pink-500/20" style={{ backgroundColor: "transparent" }}>

        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-12"
          >
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
            >
              Our Leadership
            </p>

            <h3
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                color: "#ffffff",
                lineHeight: 1.15,
              }}
            >
              The <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Minds</span> Behind JRonix
            </h3>
            <p
              className="mt-3 text-sm max-w-xl mx-auto leading-relaxed"
              style={{ color: "#a1a1aa", fontFamily: "Inter, sans-serif" }}
            >
              Passionate, skilled, and driven by innovation — click the ID badge to view full leadership details.
            </p>
          </motion.div>

          {/* Hanging ID Card Rail System */}
          <div className="relative">
            <div
              className="w-full h-[3px] rounded-full relative z-10"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 10%, rgba(255, 122, 0,0.5) 50%, rgba(255,255,255,0.22) 90%, transparent 100%)",
              }}
            />

            <div
              ref={idRailRef}
              className="flex items-start justify-center pb-6 px-4"
            >
              {displayedTeam.map((member: any, i: number) => (
                <HangingIdCard key={`${member.name}-${i}`} member={member} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 md:py-24 relative overflow-hidden" style={{ backgroundColor: "#09090b" }}>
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

          <div className="relative">
            <style>{`
            @keyframes marquee-ltr {
              0%   { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .marquee-ltr { animation: marquee-ltr 30s linear infinite; }
            .marquee-track { display: flex; width: max-content; }
            .marquee-wrap {
              overflow: hidden;
              mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
              -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
            }
            .marquee-track:hover .marquee-ltr {
              animation-play-state: paused;
            }
          `}</style>

            {/* Clean Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 sm:mb-12"
            >
              <p
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
              >
                {techData?.badge || "Technologies We Master"}
              </p>

              <h3
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "#ffffff",
                  lineHeight: 1.15,
                }}
              >
                Our <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Tech Arsenal</span>
              </h3>
              <p
                className="mt-3 text-sm max-w-md mx-auto leading-relaxed text-zinc-400"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Battle-tested tools and technologies we use to build world-class digital products.
              </p>
            </motion.div>

            {/* Clean Matte Tech Cards Marquee */}
            {(() => {
              const techIcons: Record<string, string> = {
                Flutter: "https://cdn.simpleicons.org/flutter/38bdf8",
                React: "https://cdn.simpleicons.org/react/61dafb",
                "Next.js": "https://cdn.simpleicons.org/nextdotjs/ffffff",
                Python: "https://cdn.simpleicons.org/python/ffd43b",
                FastAPI: "https://cdn.simpleicons.org/fastapi/2dd4bf",
                Firebase: "https://cdn.simpleicons.org/firebase/fbbf24",
                WordPress: "https://cdn.simpleicons.org/wordpress/38bdf8",
                Figma: "https://cdn.simpleicons.org/figma/f472b6",
                AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
                Docker: "https://cdn.simpleicons.org/docker/38bdf8",
                PostgreSQL: "https://cdn.simpleicons.org/postgresql/60a5fa",
                MongoDB: "https://cdn.simpleicons.org/mongodb/34d399",
                appstore: "https://cdn.simpleicons.org/appstore/38bdf8",
                "Google play store": "https://cdn.simpleicons.org/googleplay/34d399",
              };
              const technologies: string[] = techData?.technologies || [
                "MongoDB",
                "appstore",
                "Google play store",
                "Flutter",
                "React",
                "Next.js",
                "Python",
                "FastAPI",
                "Firebase",
                "WordPress",
                "Figma",
                "AWS",
                "Docker",
                "PostgreSQL",
              ];
              const doubled = [...technologies, ...technologies];

              const TechCard = ({ tech }: { tech: string }) => {
                const iconUrl = techIcons[tech] || "";
                return (
                  <div
                    className="group flex flex-col items-center justify-center gap-3 p-4 rounded-xl cursor-default text-center mx-2 shrink-0 transition-colors duration-200 hover:border-white/25"
                    style={{
                      width: 132,
                      height: 116,
                      background: "#141418",
                      border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
                    }}
                  >
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/[0.04]">
                      {iconUrl ? (
                        <img
                          src={iconUrl}
                          alt={tech}
                          className="w-6 h-6 object-contain"
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <Code2 size={18} className="text-zinc-300" />
                      )}
                    </div>
                    <span
                      className="text-xs font-medium text-zinc-200 leading-tight line-clamp-1"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {tech}
                    </span>
                  </div>
                );
              };

              return (
                <div className="marquee-wrap mb-10">
                  <div className="marquee-track py-2">
                    <div className="marquee-ltr flex">
                      {doubled.map((tech, i) => <TechCard key={`tech-${i}`} tech={tech} />)}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Clean Matte Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-6xl mx-auto rounded-xl overflow-hidden px-4 sm:px-6 py-5"
              style={{
                background: "#141418",
                border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
              }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-2">
                {[
                  { label: "Happy Clients", value: "30+", icon: Users },
                  { label: "Countries Served", value: "5+", icon: Globe2 },
                  { label: "Team Members", value: "10+", icon: Users },
                  { label: "Technologies", value: `${techData?.technologies?.length || 14}+`, icon: Rocket },
                  { label: "Years Experience", value: "3+", icon: Calendar },
                  { label: "Projects Delivered", value: "50+", icon: ShieldCheck },
                ].map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className={`flex items-center justify-center gap-3 px-2 py-1 ${idx > 0 ? "lg:border-l lg:border-pink-500/20" : ""
                        }`}
                    >
                      <StatIcon size={17} className="text-zinc-400 shrink-0" />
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
                        <div className="text-[11px] whitespace-nowrap mt-0.5 text-zinc-400" style={{ fontFamily: "Inter, sans-serif" }}>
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
