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
  rInner,
  rOuter,
  halfAngleDeg,
}: {
  service: any;
  index: number;
  isFront: boolean;
  onSelect: () => void;
  rInner: number;
  rOuter: number;
  halfAngleDeg: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = iconMap[service.icon?.toLowerCase()] || Code;
  const accent = cardAccents[index % cardAccents.length];
  const isPopular = index === 2 || service.isPopular;
  const tagLabel = service.category || service.tags?.[0] || "Service";
  const rawDesc = (service.description || "").trim();
  const isGibberish =
    !rawDesc ||
    (!rawDesc.includes(" ") && rawDesc.length > 18) ||
    /dfngdkgn|asdf|qwerty|test/i.test(rawDesc);
  const displayDesc = isGibberish
    ? "Modern, high-performance custom solutions engineered with clean code for your business growth."
    : rawDesc;

  const rad = (halfAngleDeg * Math.PI) / 180;
  const sinA = Math.sin(rad);
  const cosA = Math.cos(rad);

  const boxW = Math.ceil(rOuter * sinA * 2 + 24);
  const cx = boxW / 2;
  const cy = rOuter + 12;
  const boxH = Math.ceil(cy - rInner * cosA + 12);

  const xOutL = cx - rOuter * sinA;
  const yOutL = cy - rOuter * cosA;
  const xOutR = cx + rOuter * sinA;
  const yOutR = cy - rOuter * cosA;
  const xInR = cx + rInner * sinA;
  const yInR = cy - rInner * cosA;
  const xInL = cx - rInner * sinA;
  const yInL = cy - rInner * cosA;

  // Concentric wedge path: curved outer arc, tapered sides, curved inner bottom matching logo radius
  const wedgePath = [
    `M ${xOutL.toFixed(2)} ${yOutL.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${xOutR.toFixed(2)} ${yOutR.toFixed(2)}`,
    `L ${xInR.toFixed(2)} ${yInR.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${xInL.toFixed(2)} ${yInL.toFixed(2)}`,
    `Z`,
  ].join(" ");

  const gradId = `wedge-grad-${index}`;

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative cursor-pointer group select-none"
      style={{
        width: boxW,
        height: boxH,
        WebkitFontSmoothing: "antialiased",
        filter:
          hovered || isFront
            ? `drop-shadow(0 14px 28px rgba(0,0,0,0.85)) drop-shadow(0 0 18px ${accent.glow})`
            : `drop-shadow(0 8px 18px rgba(0,0,0,0.75))`,
      }}
    >
      {/* Razor-Sharp Concentric Wedge SVG Background & Border */}
      <svg
        width={boxW}
        height={boxH}
        viewBox={`0 0 ${boxW} ${boxH}`}
        className="absolute inset-0 pointer-events-none"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accent.color} stopOpacity="0.22" />
            <stop offset="55%" stopColor="#0f0722" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#070312" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d={wedgePath}
          fill={`url(#${gradId})`}
          stroke={hovered || isFront ? accent.color : accent.border}
          strokeWidth={hovered || isFront ? "2" : "1.5"}
          strokeLinejoin="round"
        />
      </svg>

      {/* Card Content positioned inside the wider upper-middle sector */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 pt-7 sm:pt-9"
        style={{
          maxWidth: Math.max(180, boxW * 0.7),
          margin: "0 auto",
        }}
      >
        {isPopular && (
          <div
            className="mb-2 inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[10px] font-bold text-slate-950 shadow"
            style={{
              background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
            }}
          >
            <Star size={10} fill="currentColor" />
            <span>Most Popular</span>
          </div>
        )}

        {/* Icon */}
        <div
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `${accent.color}24`,
            border: `1px solid ${accent.color}66`,
          }}
        >
          <Icon size={22} style={{ color: accent.color }} />
        </div>

        {/* Category Pill */}
        <span
          className="inline-block text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-2"
          style={{
            background: `${accent.color}24`,
            color: accent.color,
            border: `1px solid ${accent.color}50`,
            fontFamily: "Inter, sans-serif",
          }}
        >
          {tagLabel}
        </span>

        {/* Title */}
        <h3
          className="font-bold text-white mb-1.5 leading-snug text-sm sm:text-lg line-clamp-2"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="text-[11px] sm:text-xs leading-relaxed mb-3.5 line-clamp-2"
          style={{ color: "#e2e8f0", fontFamily: "Inter, sans-serif" }}
        >
          {displayDesc}
        </p>

        {/* Bottom Arrow */}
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
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const navigate = useNavigate();

  const [servicesData, setServicesData] = useState<any[]>([]);
  const [rotation, setRotation] = useState(0); // radians
  const [boardWidth, setBoardWidth] = useState(1100);

  const targetRotationRef = useRef(0);
  const currentRotationRef = useRef(0);
  const prevScrollProgressRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(0);
  const dragDistanceRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prevScrollProgressRef.current === null) {
      prevScrollProgressRef.current = latest;
      return;
    }
    const delta = latest - prevScrollProgressRef.current;
    prevScrollProgressRef.current = latest;
    targetRotationRef.current -= delta * Math.PI * 1.5;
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

  // Start with 2 cards symmetrically framed at the top (-stepAngle/2 and +stepAngle/2)
  useEffect(() => {
    const initial = -stepAngle / 2;
    targetRotationRef.current = initial;
    currentRotationRef.current = initial;
    setRotation(initial);
  }, [stepAngle]);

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
  const rInner = isMobile ? 62 : 94;
  const rOuter = isMobile ? 275 : 395;
  const halfAngleDeg = isMobile ? 35 : 37;
  const pivotY = rOuter + 12;

  return (
    <section
      ref={sectionRef}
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
          className="relative w-full h-[390px] sm:h-[530px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none overflow-hidden"
        >
          {/* Subtle Upper Arc Guide */}
          <div
            className="pointer-events-none absolute rounded-full"
            style={{
              top: "76%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: rOuter * 2.08,
              height: rOuter * 2.08,
              border: `1px solid ${APP_COLORS.borderSubtle}`,
              boxShadow: `0 0 80px ${APP_COLORS.primaryGlow}, inset 0 0 60px rgba(168, 85, 247, 0.14)`,
              background: `radial-gradient(circle at center, rgba(27, 11, 56, 0.5) 0%, rgba(14, 5, 34, 0.2) 55%, transparent 75%)`,
            }}
          />

          {/* Center Jronix Logo Hub anchored at bottom-center of the fan */}
          <div
            className="pointer-events-none absolute flex items-center justify-center"
            style={{ top: "76%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 30 }}
          >
            <div
              className="absolute w-36 h-36 sm:w-48 sm:h-48 rounded-full blur-2xl opacity-70"
              style={{
                background: `radial-gradient(circle, ${APP_COLORS.primaryGlow} 0%, ${APP_COLORS.tertiaryGlow} 60%, transparent 80%)`,
              }}
            />
            <img
              src={logoImg}
              alt="Jronix Center Core"
              draggable={false}
              className="relative w-24 h-24 sm:w-36 sm:h-36 rounded-full object-contain mix-blend-screen"
            />
          </div>

          {/* Animated Wedge Cards — Only 2 top cards visible at a time, rest reveal on scroll/swipe */}
          {cards.map((service, i) => {
            const angleRad = rotation + i * stepAngle;
            const angleDeg = (angleRad * 180) / Math.PI;
            const cos = Math.cos(angleRad); // +1 = top center, 0 = sides
            const isFront = cos > 0.55;

            // Smoothly show only the top 2 cards (~cos > 0.28) and hide the rest
            const rawVis = (cos - 0.24) / 0.34;
            const opacity = Math.max(0, Math.min(1, rawVis));
            const isVisible = opacity > 0.02;
            const zIndex = 20 + Math.round(cos * 15);

            return (
              <div
                key={`${service.title}-${i}`}
                style={{
                  position: "absolute",
                  top: "76%",
                  left: "50%",
                  transformOrigin: `50% ${pivotY}px`,
                  transform: `translate(-50%, -${pivotY}px) rotate(${angleDeg}deg)`,
                  zIndex,
                  opacity,
                  pointerEvents: isVisible ? "auto" : "none",
                  transition: isDraggingRef.current ? "none" : "opacity 0.2s ease",
                }}
              >
                <OrbitalServiceCard
                  service={service}
                  index={i}
                  isFront={isFront}
                  rInner={rInner}
                  rOuter={rOuter}
                  halfAngleDeg={halfAngleDeg}
                  onSelect={() => {
                    if (dragDistanceRef.current < 8 && isVisible) {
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
