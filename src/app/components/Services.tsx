import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "motion/react";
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
    color: "#a855f7",
    border: "rgba(168, 85, 247, 0.72)",
    bg: "linear-gradient(160deg, #1b0f38 0%, #0d071e 55%, #070312 100%)",
    glow: "rgba(168, 85, 247, 0.34)",
  },
  {
    color: "#ec4899",
    border: "rgba(236, 72, 153, 0.72)",
    bg: "linear-gradient(160deg, #2a0d2d 0%, #12061c 55%, #070312 100%)",
    glow: "rgba(236, 72, 153, 0.32)",
  },
  {
    color: "#f59e0b",
    border: "rgba(245, 158, 11, 0.75)",
    bg: "linear-gradient(160deg, #29180c 0%, #120a18 55%, #070312 100%)",
    glow: "rgba(245, 158, 11, 0.32)",
  },
  {
    color: "#38bdf8",
    border: "rgba(56, 189, 248, 0.72)",
    bg: "linear-gradient(160deg, #0b1f3a 0%, #080d22 55%, #070312 100%)",
    glow: "rgba(56, 189, 248, 0.30)",
  },
  {
    color: "#2dd4bf",
    border: "rgba(45, 212, 191, 0.72)",
    bg: "linear-gradient(160deg, #09262a 0%, #07101f 55%, #070312 100%)",
    glow: "rgba(45, 212, 191, 0.30)",
  },
];

function OrbitalServiceCard({
  service,
  index,
  isFront,
  onSelect,
}: {
  service: any;
  index: number;
  isFront: boolean;
  onSelect: () => void;
}) {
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
    ? "Modern, high-performance custom solutions engineered with clean code for your business growth."
    : rawDesc;

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl cursor-pointer group flex flex-col justify-between items-center text-center p-3.5 sm:p-4 select-none transition-shadow duration-300 w-[185px] sm:w-[220px]"
      style={{
        background: accent.bg,
        border: `1.5px solid ${hovered || isFront ? accent.color : accent.border}`,
        boxShadow:
          hovered || isFront
            ? `0 20px 50px rgba(0,0,0,0.9), 0 0 28px ${accent.glow}`
            : `0 12px 28px rgba(0,0,0,0.8)`,
        minHeight: 235,
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Most Popular Pill */}
      {isPopular && (
        <div
          className="absolute -top-3 right-4 z-20 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold text-slate-950 shadow-lg"
          style={{
            background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
            boxShadow: "0 0 16px rgba(245, 158, 11, 0.55)",
          }}
        >
          <Star size={10} fill="currentColor" />
          <span>Most Popular</span>
        </div>
      )}

      {/* Top glow flare */}
      <div
        className="pointer-events-none absolute top-0 left-5 right-5 h-[1.5px] rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent.color}, transparent)`,
        }}
      />

      <div className="flex flex-col items-center w-full">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110 mx-auto"
          style={{
            background: `${accent.color}22`,
            border: `1px solid ${accent.color}66`,
            boxShadow: `0 0 16px ${accent.glow}`,
          }}
        >
          <Icon size={18} style={{ color: accent.color }} />
        </div>

        {/* Category Pill */}
        <div className="mb-2">
          <span
            className="inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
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
          className="font-bold text-white mb-1.5 leading-snug text-sm sm:text-[15px]"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="text-[11px] leading-relaxed mb-2.5 line-clamp-2 w-full break-words"
          style={{ color: "#e2e8f0", fontFamily: "Inter, sans-serif" }}
        >
          {displayDesc}
        </p>

        {/* Checkmark Bullets */}
        <ul className="space-y-1 mb-2 w-full text-left max-w-[170px] mx-auto">
          {bullets.slice(0, 2).map((b: string) => (
            <li
              key={b}
              className="flex items-center gap-1.5 text-[11px] text-slate-100"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <CheckCircle2 size={12} style={{ color: accent.color }} className="shrink-0" />
              <span className="truncate">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Centered Circular Arrow */}
      <div className="flex justify-center pt-1.5 w-full">
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5"
          style={{
            background: `${accent.color}26`,
            border: `1px solid ${accent.border}`,
          }}
        >
          <ArrowRight size={14} />
        </span>
      </div>
    </div>
  );
}

export function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const navigate = useNavigate();

  const [servicesData, setServicesData] = useState<any[]>([]);
  const [rotation, setRotation] = useState(0); // radians
  const [boardWidth, setBoardWidth] = useState(1100);

  const targetRotationRef = useRef(0);
  const currentRotationRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(0);
  const dragDistanceRef = useRef(0);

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

  // Track board width for responsive 360° orbit radii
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

  // Smooth spring-like animation loop for rotation
  useEffect(() => {
    let animId = 0;
    const tick = () => {
      const diff = targetRotationRef.current - currentRotationRef.current;
      if (Math.abs(diff) > 0.0005) {
        currentRotationRef.current += diff * 0.12;
        setRotation(currentRotationRef.current);
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const cards = servicesData.slice(0, 6);
  const count = cards.length || 1;
  const stepAngle = (Math.PI * 2) / count;

  const rotateByStep = useCallback(
    (dir: number) => {
      targetRotationRef.current += dir * stepAngle;
    },
    [stepAngle]
  );

  // Pointer drag / swipe left & right
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartRotRef.current = targetRotationRef.current;
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(dx);
    targetRotationRef.current = dragStartRotRef.current + dx * 0.0055;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Cursor wheel scroll rotates 360° orbit left/right
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = horizontal ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 0) {
      targetRotationRef.current -= delta * 0.0032;
      if (horizontal) {
        e.preventDefault();
      }
    }
  };

  const isMobile = boardWidth < 640;
  const radiusX = isMobile
    ? Math.max(115, boardWidth * 0.34)
    : Math.min(430, boardWidth * 0.37);
  const radiusY = isMobile ? 165 : 210;

  return (
    <section
      id="services"
      className="py-14 md:py-20 relative overflow-hidden border-b border-gray-700/70"
    >
      {/* Heading */}
      <div ref={headingRef} className="max-w-4xl mx-auto px-6 text-center mb-6 md:mb-10">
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
          Swipe or scroll over the 360° board to explore our services around the Jronix core.
        </motion.p>
      </div>

      {/* 360° Interactive Orbital Board */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div
          ref={boardRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          className="relative w-full h-[610px] sm:h-[710px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
        >
          {/* Teen Patti Style Circular/Oval Board */}
          <div
            className="pointer-events-none absolute rounded-[999px]"
            style={{
              width: radiusX * 2.15,
              height: radiusY * 2.15,
              border: `2px solid ${APP_COLORS.borderGlow}`,
              boxShadow: `0 0 80px ${APP_COLORS.primaryGlow}, inset 0 0 70px rgba(168, 85, 247, 0.22)`,
              background: `radial-gradient(ellipse at center, #1b0b38 0%, #0e0522 62%, #070312 100%)`,
            }}
          />
          <div
            className="pointer-events-none absolute rounded-[999px]"
            style={{
              width: radiusX * 1.85,
              height: radiusY * 1.85,
              border: `1.5px solid rgba(245, 158, 11, 0.38)`,
            }}
          />
          <div
            className="pointer-events-none absolute rounded-full"
            style={{
              width: isMobile ? 132 : 176,
              height: isMobile ? 132 : 176,
              border: `1.5px dashed rgba(236, 72, 153, 0.45)`,
              boxShadow: `0 0 40px ${APP_COLORS.secondaryGlow}`,
            }}
          />

          {/* Center Jronix Logo Hub (always clear at center of board) */}
          <div
            className="pointer-events-none absolute flex items-center justify-center"
            style={{ zIndex: 25 }}
          >
            <div
              className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full blur-2xl opacity-65"
              style={{
                background: `radial-gradient(circle, ${APP_COLORS.primaryGlow} 0%, ${APP_COLORS.tertiaryGlow} 60%, transparent 80%)`,
              }}
            />
            <img
              src={logoImg}
              alt="Jronix Center Core"
              draggable={false}
              className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full object-contain mix-blend-screen"
            />
          </div>

          {/* 360° Orbiting Crystal-Sharp Cards */}
          {cards.map((service, i) => {
            const angle = rotation + i * stepAngle;
            const sin = Math.sin(angle);
            const cos = Math.cos(angle); // +1 = front, -1 = back

            const x = Math.round(sin * radiusX);
            const y = Math.round(cos * radiusY);
            const isFront = cos > 0.55;
            const zIndex = cos >= 0 ? 30 + Math.round(cos * 15) : 10 + Math.round((cos + 1) * 5);
            const opacity = cos >= 0 ? 1 : 0.85 + (cos + 1) * 0.15;

            return (
              <div
                key={`${service.title}-${i}`}
                style={{
                  position: "absolute",
                  transform: `translate3d(${x}px, ${y}px, 0)`,
                  zIndex,
                  opacity,
                  transition: isDraggingRef.current ? "none" : "opacity 0.15s ease",
                }}
              >
                <OrbitalServiceCard
                  service={service}
                  index={i}
                  isFront={isFront}
                  onSelect={() => {
                    if (dragDistanceRef.current < 8) {
                      navigate(`/service/${toSlug(service.title)}`);
                    }
                  }}
                />
              </div>
            );
          })}

          {/* Left / Right Swipe Controls */}
          <button
            type="button"
            onClick={() => rotateByStep(1)}
            aria-label="Rotate services left"
            className="hidden sm:flex absolute left-2 md:left-4 z-50 w-11 h-11 rounded-full items-center justify-center text-white transition-all duration-200 hover:scale-110"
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
            onClick={() => rotateByStep(-1)}
            aria-label="Rotate services right"
            className="hidden sm:flex absolute right-2 md:right-4 z-50 w-11 h-11 rounded-full items-center justify-center text-white transition-all duration-200 hover:scale-110"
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
            <span>Drag Left / Right or Scroll Mouse Wheel to Spin 360°</span>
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
    </section>
  );
}
