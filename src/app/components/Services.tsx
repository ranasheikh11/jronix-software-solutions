import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { Smartphone, Globe, Server, Pen, Upload, Brain, Layout, ArrowRight, Zap, Code, Sparkles, CheckCircle2, LayoutGrid, Star } from "lucide-react";
import { Link } from "react-router";
import apiClient from "../../api/client";
import { toSlug } from "../pages/SingleService";

const iconMap: Record<string, any> = {
  mobile: Smartphone,
  globe: Globe,
  server: Server,
  pen: Pen,
  upload: Upload,
  brain: Brain,
  layout: Layout,
  lightning: Zap,
  code: Code,
};

const cardAccents = [
  { color: "#a855f7", border: "rgba(168, 85, 247, 0.6)", bg: "linear-gradient(155deg, rgba(139, 92, 246, 0.25) 0%, rgba(12, 16, 48, 0.92) 55%, rgba(6, 10, 32, 0.96) 100%)", glow: "rgba(168, 85, 247, 0.28)" },
  { color: "#38bdf8", border: "rgba(56, 189, 248, 0.6)", bg: "linear-gradient(155deg, rgba(14, 165, 233, 0.24) 0%, rgba(7, 20, 52, 0.92) 55%, rgba(4, 12, 34, 0.96) 100%)", glow: "rgba(56, 189, 248, 0.26)" },
  { color: "#2dd4bf", border: "rgba(45, 212, 191, 0.65)", bg: "linear-gradient(155deg, rgba(20, 184, 166, 0.26) 0%, rgba(6, 30, 46, 0.92) 55%, rgba(4, 16, 32, 0.96) 100%)", glow: "rgba(45, 212, 191, 0.30)" },
  { color: "#fb923c", border: "rgba(251, 146, 60, 0.6)", bg: "linear-gradient(155deg, rgba(249, 115, 22, 0.24) 0%, rgba(28, 18, 22, 0.92) 55%, rgba(14, 10, 18, 0.96) 100%)", glow: "rgba(251, 146, 60, 0.26)" },
  { color: "#60a5fa", border: "rgba(96, 165, 250, 0.6)", bg: "linear-gradient(155deg, rgba(59, 130, 246, 0.24) 0%, rgba(9, 22, 56, 0.92) 55%, rgba(4, 13, 36, 0.96) 100%)", glow: "rgba(59, 130, 246, 0.26)" },
];

function ServiceCard({ service, index }: { service: any; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = iconMap[service.icon?.toLowerCase()] || Code;
  const accent = cardAccents[index % cardAccents.length];
  const isPopular = index === 2 || service.isPopular;
  const bullets: string[] =
    service.features?.length > 0
      ? service.features.slice(0, 3)
      : service.tags?.length > 0
      ? service.tags.slice(0, 3)
      : ["Custom Solutions", "Scalable Architecture", "24/7 Support"];
  const tagLabel = service.category || service.tags?.[0] || "Service";
  const rawDesc = (service.description || "").trim();
  const isGibberish =
    !rawDesc ||
    (!rawDesc.includes(" ") && rawDesc.length > 18) ||
    /dfngdkgn|asdf|qwerty|test/i.test(rawDesc);
  const displayDesc = isGibberish
    ? "Modern, high-performance custom websites engineered with clean code for your business growth."
    : rawDesc;

  return (
    <Link
      to={`/service/${toSlug(service.title)}`}
      className="relative rounded-2xl overflow-visible cursor-pointer group flex flex-col justify-between items-center text-center p-5 transition-all duration-300 hover:-translate-y-1.5 w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(20%-16px)] min-w-[220px]"
      style={{
        background: accent.bg,
        border: `1px solid ${hovered ? accent.color : accent.border}`,
        boxShadow: hovered
          ? `0 16px 40px ${accent.glow}, inset 0 0 22px ${accent.color}18`
          : `0 10px 28px rgba(2, 8, 23, 0.7), 0 0 20px ${accent.glow}`,
        backdropFilter: "blur(14px)",
        textDecoration: "none",
        minHeight: 330,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Most Popular Pill */}
      {isPopular && (
        <div
          className="absolute -top-3 right-4 z-20 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold text-slate-950 shadow-lg"
          style={{
            background: "linear-gradient(90deg, #2dd4bf, #5eead4)",
            boxShadow: "0 0 16px rgba(45, 212, 191, 0.55)",
          }}
        >
          <Star size={10} fill="currentColor" />
          <span>Most Popular</span>
        </div>
      )}

      {/* Top glow flare */}
      <div
        className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] rounded-full"
        style={{ background: `linear-gradient(90deg, transparent, ${accent.color}, transparent)` }}
      />

      <div className="flex flex-col items-center w-full">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 mx-auto"
          style={{
            background: `${accent.color}22`,
            border: `1px solid ${accent.color}55`,
            boxShadow: `0 0 18px ${accent.glow}`,
          }}
        >
          <Icon size={22} style={{ color: accent.color }} />
        </div>

        {/* Category Pill */}
        <div className="mb-3">
          <span
            className="inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
            style={{
              background: `${accent.color}24`,
              color: accent.color,
              border: `1px solid ${accent.color}40`,
              fontFamily: "Inter, sans-serif",
            }}
          >
            {tagLabel}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-bold text-white mb-2 leading-snug text-base sm:text-[17px]"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="text-xs leading-relaxed mb-4 line-clamp-2 w-full break-words"
          style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
        >
          {displayDesc}
        </p>

        {/* Checkmark Bullets */}
        <ul className="space-y-2 mb-4 w-full text-left max-w-[190px] mx-auto">
          {bullets.map((b: string) => (
            <li key={b} className="flex items-center gap-2 text-xs text-slate-200" style={{ fontFamily: "Inter, sans-serif" }}>
              <CheckCircle2 size={13} style={{ color: accent.color }} className="shrink-0" />
              <span className="truncate">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Centered Circular Arrow */}
      <div className="flex justify-center pt-2 w-full">
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5"
          style={{
            background: `${accent.color}1e`,
            border: `1px solid ${accent.border}`,
          }}
        >
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const [servicesData, setServicesData] = useState<any[]>([]);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const defaultData = [
    { title: "App Publishing", description: "End-to-end iOS App Store and Google Play Store deployment, including ASO and compliance checks.", tags: ["APP STORE", "PLAY STORE"], icon: "upload", highlightIcon: "lightning", highlightText: "100% Approval Rate" },
    { title: "Flutter App Development", description: "Native-feeling, high-performance mobile apps built once and shipped to both stores — faster timelines, one shared codebase.", tags: ["IOS", "ANDROID"], icon: "mobile", highlightIcon: "lightning", highlightText: "Single Codebase" },
    { title: "WordPress Website Development", description: "Custom admin dashboards that sync straight to your live site — add a service, set its tags, and it appears instantly.", tags: ["WEBSITE", "WORDPRESS"], icon: "globe", highlightIcon: "lightning", highlightText: "Real-Time Sync" },
    { title: "UI/UX Design", description: "Pixel-perfect, conversion-focused interfaces built with Figma. From wireframes to polished design systems.", tags: ["FIGMA", "DESIGN"], icon: "pen", highlightIcon: "lightning", highlightText: "Premium Quality" },
    { title: "Backend & API Development", description: "Scalable REST & GraphQL APIs powered by Node.js, FastAPI or Django — secure, documented, and production-ready.", tags: ["API", "SERVER"], icon: "server", highlightIcon: "lightning", highlightText: "99.9% Uptime" },
    { title: "AI Integration", description: "Integrate OpenAI, Gemini, or custom ML models into your product — chatbots, recommendations, automation.", tags: ["AI", "ML"], icon: "brain", highlightIcon: "lightning", highlightText: "Cutting Edge" },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await apiClient.get('/services');
        if (response.data && response.data.length > 0) {
          setServicesData(response.data);
        } else {
          setServicesData(defaultData);
        }
      } catch {
        setServicesData(defaultData);
      }
    };
    fetchServices();
  }, []);

  // Duplicate for seamless infinite loop
  const doubled = [...servicesData, ...servicesData];

  return (
    <section id="services" className="py-14 md:py-20 relative overflow-hidden border-b border-gray-700/70">
      {/* Heading — full width center */}
      <div ref={headingRef} className="max-w-4xl mx-auto px-6 text-center mb-10 md:mb-12">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          className="inline-flex items-center gap-2 text-xs font-medium px-4 py-1.5 rounded-full mb-4"
          style={{
            color: "#ffffff",
            fontFamily: "Inter, sans-serif",
            background: "rgba(6, 20, 51, 0.85)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
          }}
        >
          <Sparkles size={13} className="text-sky-400" />
          <span>Our Services</span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4.5vw, 3.35rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          <span style={{ color: "#ffffff" }}>Everything You Need to </span>
          <span
            className="block sm:inline"
            style={{
              background: "linear-gradient(90deg, #38bdf8 0%, #60a5fa 45%, #a855f7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Ship &amp; Scale
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-sm leading-relaxed max-w-xl mx-auto mt-4"
          style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
        >
          Full-spectrum digital services — design, build, launch, and grow. One team, every skill.
        </motion.p>
      </div>

      {/* Centered Responsive Cards Flex-Grid */}
      {servicesData.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-5 pt-3">
            {servicesData.slice(0, 5).map((s, i) => (
              <ServiceCard key={`${s.title}-${i}`} service={s} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 md:mt-12 px-6"
      >
        <button
          onClick={() => { const el = document.getElementById("contact"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
          className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
          style={{
            background: "linear-gradient(90deg, #38bdf8 0%, #8b5cf6 100%)",
            boxShadow: "0 8px 28px rgba(56, 189, 248, 0.35)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <span>Start a Project</span>
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <Link
          to="/services"
          className="flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
          style={{
            background: "rgba(6, 20, 51, 0.8)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <LayoutGrid size={15} className="text-sky-400" />
          <span>View All Services</span>
        </Link>
      </motion.div>
    </section>
  );
}
