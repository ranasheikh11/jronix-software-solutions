import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView, useScroll, useMotionValueEvent } from "motion/react";
import {
  Smartphone,
  Globe,
  Server,
  Pen,
  Upload,
  Brain,
  Layout,
  ArrowRight,
  Zap,
  Code,
  Sparkles,
  CheckCircle2,
  LayoutGrid,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import apiClient from "../../api/client";
import { toSlug } from "../pages/SingleService";
import { APP_COLORS } from "../../core/appColor";
import logoImg from "../../imports/logo_round.jpg";
import servicesJourneyBg from "../../imports/services_journey_bg.jpg";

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
  {
    color: "#ec4899",
    border: "rgba(255, 255, 255, 0.14)",
    bg: "linear-gradient(160deg, #1b0f38 0%, #0d071e 55%, #09090b 100%)",
    glow: "rgba(255, 255, 255, 0.14)",
  },
  {
    color: "#ec4899",
    border: "rgba(255, 255, 255, 0.14)",
    bg: "linear-gradient(160deg, #2a0d2d 0%, #12061c 55%, #09090b 100%)",
    glow: "rgba(255, 255, 255, 0.14)",
  },
  {
    color: "#ec4899",
    border: "rgba(236, 72, 153, 0.75)",
    bg: "linear-gradient(160deg, #29180c 0%, #120a18 55%, #09090b 100%)",
    glow: "rgba(236, 72, 153, 0.32)",
  },
  {
    color: "#38bdf8",
    border: "rgba(56, 189, 248, 0.72)",
    bg: "linear-gradient(160deg, #0b1f3a 0%, #080d22 55%, #09090b 100%)",
    glow: "rgba(56, 189, 248, 0.30)",
  },
  {
    color: "#2dd4bf",
    border: "rgba(45, 212, 191, 0.72)",
    bg: "linear-gradient(160deg, #09262a 0%, #07101f 55%, #09090b 100%)",
    glow: "rgba(45, 212, 191, 0.30)",
  },
];

function getServiceDetails(service: any): { deliverables: string[]; badge: string } {
  const title = (service.title || "").toLowerCase();
  if (title.includes("flutter") || title.includes("mobile") || title.includes("app dev")) {
    return {
      badge: "iOS + Android • 60 FPS",
      deliverables: [
        "Single Codebase for iOS & Android",
        "Clean BLoC / Riverpod Architecture",
        "REST API, Firebase & Payment Sync",
        "Push Notifications & Offline Cache",
        "Store-Ready Build & QA Testing",
      ],
    };
  }
  if (title.includes("publish") || title.includes("store")) {
    return {
      badge: "100% Approval Focus",
      deliverables: [
        "App Store & Play Console Setup",
        "Keyword & ASO Metadata Optimization",
        "Policy Compliance & Pre-Review Audit",
        "App Signing, Keystore & Bundle Config",
        "Crash-Free Release & Rollout Support",
      ],
    };
  }
  if (title.includes("wordpress") || title.includes("worpress")) {
    return {
      badge: "95+ PageSpeed • SEO Ready",
      deliverables: [
        "Custom Theme & Responsive Layout",
        "WooCommerce & Payment Integration",
        "Core Web Vitals Speed Optimization",
        "On-Page SEO & Schema Markup",
        "Hardened Security & Cloud Backups",
      ],
    };
  }
  if (title.includes("ui") || title.includes("ux") || title.includes("design")) {
    return {
      badge: "Figma Design System",
      deliverables: [
        "User Flows & Interactive Wireframes",
        "High-Fidelity Figma UI Prototypes",
        "Reusable Component & Token System",
        "Conversion-Focused Landing & App UI",
        "Developer-Ready Handoff Specs",
      ],
    };
  }
  if (title.includes("backend") || title.includes("api") || title.includes("server")) {
    return {
      badge: "99.9% Uptime • Scalable",
      deliverables: [
        "REST & GraphQL API Architecture",
        "JWT / OAuth2 Auth & Rate Limiting",
        "MongoDB & PostgreSQL Optimization",
        "Docker, Cloud Deploy & CI/CD",
        "Real-Time WebSockets & Caching",
      ],
    };
  }
  if (title.includes("ai") || title.includes("ml")) {
    return {
      badge: "Next-Gen AI Automation",
      deliverables: [
        "Custom LLM Chatbots & Assistants",
        "RAG Knowledge Base & Vector Search",
        "OpenAI, Gemini & Custom Models",
        "Automated Support & Lead Workflows",
        "Usage Analytics & Safe Guardrails",
      ],
    };
  }
  return {
    badge: "Full-Stack • Production Ready",
    deliverables: [
      "Modern React & Next.js Architecture",
      "Responsive Mobile-First Interface",
      "Full-Stack API & Database Integration",
      "Technical SEO & Fast Edge Delivery",
      "Clean, Maintainable TypeScript Code",
    ],
  };
}

function ServiceCard({
  service,
  index,
  isCenter,
  cardWidth,
  onSelect,
}: {
  service: any;
  index: number;
  isCenter: boolean;
  cardWidth: number;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = iconMap[service.icon?.toLowerCase()] || Code;
  const accent = cardAccents[index % cardAccents.length];
  const isPopular = index === 2 || service.isPopular;
  const details = getServiceDetails(service);
  const bullets: string[] =
    service.features?.length > 0 ? service.features : details.deliverables;
  const apiTags: string[] = Array.isArray(service.tags) ? service.tags.filter(Boolean) : [];
  const tagLabel = service.category || apiTags[0] || "Service";
  const highlightText = service.highlightText?.trim() || details.badge;
  const rawDesc = (service.description || "").trim();
  const isGibberish =
    !rawDesc ||
    (!rawDesc.includes(" ") && rawDesc.length > 18) ||
    /dfngdkgn|asdf|qwerty|test/i.test(rawDesc);
  const displayDesc = isGibberish
    ? "Modern, high-performance custom solutions engineered with clean code for your business growth."
    : rawDesc;

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl cursor-pointer group flex flex-col justify-between items-center text-center p-6 sm:p-8 select-none transition-shadow duration-300"
      style={{
        width: cardWidth,
        minHeight: 560,
        background: accent.bg,
        border: "none",
        boxShadow:
          hovered || isCenter
            ? `0 26px 65px rgba(0,0,0,0.88), 0 0 42px ${accent.glow}`
            : `0 18px 42px rgba(0,0,0,0.75), 0 0 18px rgba(0,0,0,0.5)`,
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Most Popular Pill */}
      {isPopular && (
        <div
          className="absolute -top-3.5 right-5 z-20 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold text-slate-950 shadow-lg"
          style={{
            background: "linear-gradient(90deg, #7c3aed, #ec4899, #ff7a00)",
            boxShadow: "0 0 18px rgba(236, 72, 153, 0.55)",
          }}
        >
          <Star size={11} fill="currentColor" />
          <span>Most Popular</span>
        </div>
      )}

      <div className="flex flex-col items-center w-full">
        {/* Icon */}
        <div
          className="w-13 h-13 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 mx-auto"
          style={{
            background: `${accent.color}22`,
            border: `1px solid ${accent.color}66`,
            boxShadow: `0 0 18px ${accent.glow}`,
          }}
        >
          <Icon size={24} style={{ color: accent.color }} />
        </div>

        {/* Category Pill */}
        <div className="mb-3">
          <span
            className="inline-block text-[11px] font-semibold px-3 py-0.5 rounded-full"
            style={{
              background: `${accent.color}24`,
              color: accent.color,
              border: `1px solid ${accent.color}50`,
              fontFamily: "Inter, sans-serif",
            }}
          >
            {tagLabel}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-bold text-white mb-2.5 leading-snug text-lg sm:text-xl"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {service.title}
        </h3>

        {/* Highlight Pill from Admin API / Service Spec */}
        {highlightText && (
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mb-3.5"
            style={{
              background: `${accent.color}20`,
              color: accent.color,
              border: `1px solid ${accent.color}48`,
              fontFamily: "Inter, sans-serif",
            }}
          >
            <Zap size={12} />
            <span>{highlightText}</span>
          </div>
        )}

        {/* Description from Admin API */}
        <p
          className="text-xs sm:text-sm leading-relaxed mb-4 line-clamp-4 w-full break-words"
          style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
        >
          {displayDesc}
        </p>

        {/* Rich Service Deliverables Checklist */}
        <ul className="space-y-2.5 mb-4 w-full text-left max-w-[270px] mx-auto">
          {bullets.map((b: string) => (
            <li
              key={b}
              className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-100"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <CheckCircle2 size={15} style={{ color: accent.color }} className="shrink-0" />
              <span className="truncate">{b}</span>
            </li>
          ))}
        </ul>

        {/* Admin API Tags */}
        {apiTags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5 mb-3">
            {apiTags.slice(0, 4).map((tag: string) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2.5 py-0.5 rounded-md"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#e2e8f0",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="flex items-center justify-center gap-2.5 pt-3.5 w-full border-t border-pink-500/20">
        <span
          className="text-xs sm:text-sm font-semibold text-white"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Explore Service
        </span>
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-1"
          style={{
            background: `${accent.color}26`,
            border: `1.5px solid ${accent.color}`,
          }}
        >
          <ArrowRight size={15} />
        </span>
      </div>
    </div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const navigate = useNavigate();

  const [servicesData, setServicesData] = useState<any[]>([]);
  const [pos, setPos] = useState(1);
  const [boardWidth, setBoardWidth] = useState(1280);

  const targetPosRef = useRef(1);
  const currentPosRef = useRef(1);
  const scrollPosRef = useRef(0);
  const manualOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragDistanceRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const totalTravel = Math.max(1, Math.min(servicesData.length || 4, 6) - 1);
    scrollPosRef.current = latest * totalTravel * 0.65;
    targetPosRef.current = 1 + scrollPosRef.current + manualOffsetRef.current;
  });

  const defaultData = [
    {
      title: "App Publishing",
      description:
        "End-to-end iOS App Store and Google Play Store deployment, including ASO and compliance checks.",
      tags: ["APP STORE", "PLAY STORE"],
      icon: "upload",
    },
    {
      title: "Flutter App Development",
      description:
        "Native-feeling, high-performance mobile apps built once and shipped to both stores — faster timelines.",
      tags: ["IOS", "ANDROID"],
      icon: "mobile",
    },
    {
      title: "WordPress Website Development",
      description:
        "Custom admin dashboards that sync straight to your live site — fast, secure, and SEO-ready.",
      tags: ["WEBSITE", "WORDPRESS"],
      icon: "globe",
    },
    {
      title: "UI/UX Design",
      description:
        "Pixel-perfect, conversion-focused interfaces built with Figma. From wireframes to polished systems.",
      tags: ["FIGMA", "DESIGN"],
      icon: "pen",
    },
    {
      title: "Backend & API Development",
      description:
        "Scalable REST & GraphQL APIs powered by Node.js, FastAPI or Django — secure and production-ready.",
      tags: ["API", "SERVER"],
      icon: "server",
    },
    {
      title: "AI Integration",
      description:
        "Integrate OpenAI, Gemini, or custom ML models into your product — chatbots and automation.",
      tags: ["AI", "ML"],
      icon: "brain",
    },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await apiClient.get("/services");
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

  useEffect(() => {
    const updateSize = () => {
      if (boardRef.current) {
        setBoardWidth(boardRef.current.clientWidth);
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    let animId = 0;
    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;
      if (Math.abs(diff) > 0.001) {
        currentPosRef.current += diff * 0.14;
        setPos(currentPosRef.current);
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const cards = servicesData.slice(0, 6);
  const count = cards.length || 1;

  const stepBy = useCallback((dir: number) => {
    manualOffsetRef.current = Math.round(manualOffsetRef.current) + dir;
    targetPosRef.current = 1 + scrollPosRef.current + manualOffsetRef.current;
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = manualOffsetRef.current;
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(dx);
    manualOffsetRef.current = dragStartOffsetRef.current - dx / 260;
    targetPosRef.current = 1 + scrollPosRef.current + manualOffsetRef.current;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = horizontal ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 0) {
      manualOffsetRef.current += delta * 0.0022;
      targetPosRef.current = 1 + scrollPosRef.current + manualOffsetRef.current;
      if (horizontal) {
        e.preventDefault();
      }
    }
  };

  const isMobile = boardWidth < 640;
  // Full-screen 3-card sizing with generous gap so tilted bottom corners never collide
  const cardWidth = isMobile
    ? Math.min(270, boardWidth - 52)
    : Math.min(375, Math.max(250, (boardWidth - 210) / 3));
  const stepX = isMobile ? cardWidth + 36 : cardWidth + 72;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-14 md:py-20 relative overflow-hidden border-b border-gray-700/70"
      style={{ backgroundColor: "#09090b" }}
    >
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
      <div className="relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="max-w-4xl mx-auto px-6 text-center mb-8 md:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 text-xs font-medium px-4 py-1.5 rounded-full mb-4"
            style={{
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              background: APP_COLORS.surfaceCard,
              border: `1px solid ${APP_COLORS.borderSubtle}`,
            }}
          >
            <Sparkles size={13} style={{ color: APP_COLORS.highlight }} />
            <span>Our Services</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.5vw, 3.35rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#ffffff" }}>Everything You Need to </span>
            <span
              className="block sm:inline"
              style={{
                background: APP_COLORS.textGradient,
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
            style={{ color: APP_COLORS.textMuted, fontFamily: "Inter, sans-serif" }}
          >
            Scroll or swipe to reveal more services fanned around the Jronix core.
          </motion.p>
        </div>

        {/* Full-Width 3-Card Animated Fan around Center Logo */}
        <div className="w-full px-3 sm:px-5 relative">
          <div
            ref={boardRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            className="relative w-full h-[690px] sm:h-[760px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none overflow-x-clip"
          >
            {/* 3 Visible 4-Corner Cards in a Playing-Card Fan with clean gaps */}
            {cards.map((service, i) => {
              let diff = (((i - pos) % count) + count) % count;
              if (diff > count / 2) diff -= count;

              const absDiff = Math.abs(diff);
              const isVisible = absDiff <= 1.38;
              const opacity = isVisible ? Math.min(1, (1.42 - absDiff) / 0.35) : 0;

              const x = Math.round(diff * stepX);
              const y = Math.round(Math.pow(absDiff, 1.6) * (isMobile ? 22 : 28)) - (isMobile ? 48 : 42);
              const tiltDeg = diff * 8;
              const isCenter = absDiff < 0.35;
              const zIndex = 30 - Math.round(absDiff * 10);

              return (
                <div
                  key={`${service.title}-${i}`}
                  style={{
                    position: "absolute",
                    transform: `translate3d(${x}px, ${y}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`,
                    zIndex,
                    opacity,
                    pointerEvents: isVisible ? "auto" : "none",
                    transition: isDraggingRef.current ? "none" : "opacity 0.18s ease",
                  }}
                >
                  <ServiceCard
                    service={service}
                    index={i}
                    isCenter={isCenter}
                    cardWidth={cardWidth}
                    onSelect={() => {
                      if (dragDistanceRef.current < 8 && isVisible) {
                        navigate(`/service/${toSlug(service.title)}`);
                      }
                    }}
                  />
                </div>
              );
            })}

            {/* Center Jronix Logo Hub anchored below the 3-card fan */}
            <div
              className="pointer-events-none absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 flex items-center justify-center"
              style={{ zIndex: 35 }}
            >
              <div
                className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full blur-2xl opacity-70"
                style={{
                  background: `radial-gradient(circle, ${APP_COLORS.primaryGlow} 0%, ${APP_COLORS.tertiaryGlow} 60%, transparent 80%)`,
                }}
              />
              <img
                src={logoImg}
                alt="Jronix Center Core"
                draggable={false}
                className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full object-contain mix-blend-screen"
              />
            </div>

            {/* Left / Right Swipe Controls */}
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous service"
              className="flex absolute left-2 sm:left-4 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center text-white transition-all duration-200 hover:scale-110"
              style={{
                background: APP_COLORS.surfaceCard,
                border: `1px solid ${APP_COLORS.borderSubtle}`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.6)`,
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next service"
              className="flex absolute right-2 sm:right-4 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center text-white transition-all duration-200 hover:scale-110"
              style={{
                background: APP_COLORS.surfaceCard,
                border: `1px solid ${APP_COLORS.borderSubtle}`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.6)`,
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Helper hint */}
          <div className="text-center mt-2">
            <span
              className="inline-flex items-center gap-2 text-xs px-3.5 py-1 rounded-full"
              style={{
                color: APP_COLORS.textSecondary,
                background: APP_COLORS.surfaceCard,
                border: `1px solid ${APP_COLORS.borderSubtle}`,
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span>Drag Left / Right or Scroll to Animate Services</span>
            </span>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 md:mt-12 px-6"
        >
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
            style={{
              background: APP_COLORS.primaryGradient,
              boxShadow: `0 8px 28px ${APP_COLORS.primaryGlow}`,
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
              background: APP_COLORS.surfaceCard,
              border: `1px solid ${APP_COLORS.borderSubtle}`,
              fontFamily: "Inter, sans-serif",
            }}
          >
            <LayoutGrid size={15} style={{ color: APP_COLORS.highlight }} />
            <span>View All Services</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
