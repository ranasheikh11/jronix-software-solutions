import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Play, ArrowRight } from "lucide-react";
import logoImg from "../../imports/logo_round.jpg";
import apiClient from "../../api/client";
import { APP_COLORS } from "../../core/appColor";

const techIcons = [
  { name: "Flutter", iconUrl: "https://cdn.simpleicons.org/flutter/38bdf8", color: "#38bdf8" },
  { name: "React", iconUrl: "https://cdn.simpleicons.org/react/61dafb", color: "#61dafb" },
  { name: "Python", iconUrl: "https://cdn.simpleicons.org/python/ffd43b", color: "#ffd43b" },
  { name: "Figma", iconUrl: "https://cdn.simpleicons.org/figma/f472b6", color: "#ff7a00" },
  { name: "Firebase", iconUrl: "https://cdn.simpleicons.org/firebase/fbbf24", color: "#ff7a00" },
  { name: "Next.js", iconUrl: "https://cdn.simpleicons.org/nextdotjs/ffffff", color: "#e8f4ff" },
  { name: "FastAPI", iconUrl: "https://cdn.simpleicons.org/fastapi/2dd4bf", color: "#2dd4bf" },
];

export function Hero() {
  const [heroData, setHeroData] = useState<any>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  // Smooth spring motion values for cursor parallax & aura
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const pendulumRotate = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const pendulumX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const pullY = useMotionValue(0);
  const threadHeight = useTransform(pullY, (v) => 162 + Math.max(0, v));
  const auraX = useTransform(smoothX, [-0.5, 0.5], ["-25%", "25%"]);
  const auraY = useTransform(smoothY, [-0.5, 0.5], ["-25%", "25%"]);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const response = await apiClient.get("/hero");
        setHeroData(response.data);
      } catch (error) {
        console.error("Failed to fetch hero data:", error);
      }
    };
    fetchHeroData();
  }, []);

  const typewriterWords =
    heroData?.titles?.length > 0
      ? heroData.titles.map((t: string) => t.replace(/^We Build /i, ""))
      : ["Mobile Apps", "Digital Products", "Web Platforms", "AI Solutions"];

  useEffect(() => {
    const word = typewriterWords[wordIndex];
    if (!word) return;

    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % typewriterWords.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex, typewriterWords]);

  // Interactive animated waves + ember particles canvas reacting to cursor
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: -0.00025 - Math.random() * 0.0005,
      size: 1.2 + Math.random() * 2.4,
      hue: Math.random() > 0.45 ? "amber" : "magenta",
      alpha: 0.35 + Math.random() * 0.55,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      const px = (pointerRef.current.x - 0.5) * 45;
      const py = (pointerRef.current.y - 0.5) * 35;

      // Left / bottom-left flowing wave ribbons (extend beyond edges so cursor parallax never exposes a gap)
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = height * (0.78 + layer * 0.07);
        const endX = width * 0.75 + 50;
        ctx.moveTo(-50, height);
        for (let x = -50; x <= endX; x += 24) {
          const norm = Math.max(0, Math.min(1, x / (width * 0.72)));
          const wave =
            Math.sin(norm * 4.5 + t * (1.1 + layer * 0.25) + layer) * (24 + layer * 10) +
            Math.cos(norm * 2.5 - t * 0.7) * 14;
          const y = baseY - (1 - norm) * height * 0.22 + wave + py * 0.35;
          ctx.lineTo(x + px * 0.25, y);
        }
        ctx.lineTo(endX, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - 120, width * 0.65, height);
        grad.addColorStop(0, `rgba(124, 58, 237, ${0.26 - layer * 0.06})`);
        grad.addColorStop(0.55, `rgba(236, 72, 153, ${0.2 - layer * 0.05})`);
        grad.addColorStop(1, "rgba(9, 9, 11, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Bottom-right / right flowing wave ribbons (extend past width + 50 so right edge never clips)
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const startX = width * 0.28;
        const rightEdge = width + 50;
        ctx.moveTo(rightEdge, height);
        ctx.lineTo(startX - 50, height);
        for (let x = startX - 50; x <= rightEdge; x += 24) {
          const norm = Math.max(0, Math.min(1, (x - startX) / Math.max(1, width - startX)));
          const wave =
            Math.sin(norm * 5 - t * (1.2 + layer * 0.2) + layer) * (22 + layer * 9) +
            Math.cos(norm * 3 + t * 0.8) * 12;
          const y = height * (0.94 - norm * 0.32) + wave - py * 0.35;
          ctx.lineTo(x - px * 0.25, y);
        }
        ctx.lineTo(rightEdge, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(startX, height, width, height * 0.55);
        grad.addColorStop(0, "rgba(9, 9, 11, 0)");
        grad.addColorStop(0.5, `rgba(236, 72, 153, ${0.18 - layer * 0.04})`);
        grad.addColorStop(1, `rgba(255, 122, 0, ${0.24 - layer * 0.05})`);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Glowing ember / star particles with cursor interaction
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const sx = p.x * width;
        const sy = p.y * height;

        // Subtle cursor attraction / glow boost
        const mx = pointerRef.current.x * width;
        const my = pointerRef.current.y * height;
        const dx = mx - sx;
        const dy = my - sy;
        const dist = Math.hypot(dx, dy);
        let drawX = sx;
        let drawY = sy;
        let radius = p.size;
        let alpha = p.alpha;

        if (pointerRef.current.active && dist < 180) {
          const factor = (1 - dist / 180) * 14;
          drawX += (dx / (dist || 1)) * factor;
          drawY += (dy / (dist || 1)) * factor;
          radius += (1 - dist / 180) * 1.4;
          alpha = Math.min(1, alpha + 0.35);
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "amber"
            ? `rgba(255, 122, 0, ${alpha})`
            : `rgba(236, 72, 153, ${alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.hue === "amber" ? "#ec4899" : "#ec4899";
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny, active: true };
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative lg:min-h-screen lg:flex lg:items-center overflow-hidden border-b border-pink-500/20"
      style={{ backgroundColor: APP_COLORS.bgBase }}
    >
      {/* Interactive Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-0 w-full h-full"
      />

      {/* Cursor-Reactive Soft Ambient Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-65"
        style={{ x: auraX, y: auraY }}
      >
        <div
          className="absolute top-1/4 left-1/3 w-[520px] h-[520px] rounded-full blur-[130px]"
          style={{
            background: `radial-gradient(circle, ${APP_COLORS.primaryGlow} 0%, ${APP_COLORS.secondaryGlow} 45%, transparent 75%)`,
          }}
        />
      </motion.div>

      {/* Hanging Jronix Logo from center of "Get a Quote" Button */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-20">
        <div className="max-w-[1520px] mx-auto px-6 relative h-full">
          {/* Exact horizontal center of the "Get a Quote" button (~105px from right edge of max-w-[1520px]) */}
          <div className="absolute top-[74px] right-[105px] translate-x-1/2">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              style={{
                rotate: pendulumRotate,
                x: pendulumX,
                transformOrigin: "top center",
              }}
              className="pointer-events-auto flex flex-col items-center"
            >
              <motion.div
                animate={{ rotate: [-1.4, 1.4, -1.4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "top center" }}
                className="relative flex flex-col items-center"
              >
                {/* Realistic Long Twisted Thread (absolute so growing height never double-shifts the logo) */}
                <motion.div
                  style={{ height: threadHeight }}
                  className="w-[3px] absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden pointer-events-none z-0"
                >
                  <svg
                    width="3"
                    height="100%"
                    preserveAspectRatio="none"
                    className="w-full h-full block"
                  >
                    <defs>
                      <pattern
                        id="twistedCord"
                        width="3"
                        height="8"
                        patternUnits="userSpaceOnUse"
                      >
                        <rect width="3" height="8" fill="#5b21b6" opacity="0.55" />
                        <path
                          d="M0 0 L3 4 L0 8"
                          stroke="#ff7a00"
                          strokeWidth="1.1"
                          fill="none"
                          opacity="0.85"
                        />
                        <path
                          d="M3 0 L0 4 L3 8"
                          stroke="#ec4899"
                          strokeWidth="0.9"
                          fill="none"
                          opacity="0.65"
                        />
                      </pattern>
                    </defs>
                    <rect width="3" height="100%" fill="url(#twistedCord)" />
                  </svg>
                </motion.div>

                {/* Draggable Ring + Logo (pull down to go to Get a Quote / Contact) */}
                <motion.div
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 110 }}
                  dragElastic={0.18}
                  dragSnapToOrigin
                  whileHover={{ scale: 1.04 }}
                  whileDrag={{ scale: 1.02 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 45) {
                      scrollTo("contact");
                    }
                  }}
                  style={{ y: pullY }}
                  className="group relative flex flex-col items-center cursor-grab active:cursor-grabbing mt-[158px]"
                >
                  {/* Small Thread Knot */}
                  <div
                    className="w-2 h-2 rounded-full relative z-0 -mb-1"
                    style={{
                      background: "linear-gradient(135deg, #fde047, #ec4899)",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.8)",
                    }}
                  />

                  {/* Tying Ring on the BACKSIDE of the Logo */}
                  <div
                    className="w-6 h-6 rounded-full -mb-2.5 relative z-0"
                    style={{
                      border: `2.5px solid ${APP_COLORS.tertiary}`,
                      boxShadow: `0 0 12px ${APP_COLORS.tertiaryGlow}, inset 0 0 5px rgba(255,255,255,0.45)`,
                      background: "transparent",
                    }}
                  />

                  {/* Logo Only (in front of ring, opaque inner disc hides ring backside) */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div
                      className="absolute w-[92%] h-[92%] rounded-full"
                      style={{ backgroundColor: APP_COLORS.bgBase }}
                    />
                    <img
                      src={logoImg}
                      alt="Jronix Emblem — Pull down for a Quote"
                      draggable={false}
                      className="relative z-10 w-60 h-60 xl:w-68 xl:h-68 rounded-full object-contain mix-blend-screen select-none pointer-events-none"
                    />
                  </div>

                  {/* Subtle Hover Hint */}
                  <span
                    className="mt-1 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: APP_COLORS.surfaceCard,
                      color: APP_COLORS.textSecondary,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    Pull down for Quote ↓
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-14 md:pb-16 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Mobile Hanging Logo with Twisted Thread (matching Desktop) */}
          <div className="lg:hidden flex justify-center -mt-2 mb-2">
            <motion.div
              animate={{ rotate: [-1.4, 1.4, -1.4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "top center" }}
              className="relative flex flex-col items-center"
            >
              {/* Twisted Thread */}
              <div className="w-[3px] h-14 overflow-hidden pointer-events-none">
                <svg width="3" height="100%" preserveAspectRatio="none" className="w-full h-full block">
                  <defs>
                    <pattern id="twistedCordMobile" width="3" height="8" patternUnits="userSpaceOnUse">
                      <rect width="3" height="8" fill="#5b21b6" opacity="0.55" />
                      <path d="M0 0 L3 4 L0 8" stroke="#ff7a00" strokeWidth="1.1" fill="none" opacity="0.85" />
                      <path d="M3 0 L0 4 L3 8" stroke="#ec4899" strokeWidth="0.9" fill="none" opacity="0.65" />
                    </pattern>
                  </defs>
                  <rect width="3" height="100%" fill="url(#twistedCordMobile)" />
                </svg>
              </div>

              {/* Draggable Ring + Logo */}
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 70 }}
                dragElastic={0.18}
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (info.offset.y > 35) {
                    scrollTo("contact");
                  }
                }}
                className="relative flex flex-col items-center cursor-grab active:cursor-grabbing -mt-1"
              >
                <div
                  className="w-2 h-2 rounded-full relative z-0 -mb-1"
                  style={{
                    background: "linear-gradient(135deg, #fde047, #ec4899)",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.8)",
                  }}
                />
                <div
                  className="w-5 h-5 rounded-full -mb-2 relative z-0"
                  style={{
                    border: `2px solid ${APP_COLORS.tertiary}`,
                    background: "transparent",
                  }}
                />
                <div className="relative z-10 flex items-center justify-center">
                  <div
                    className="absolute w-[92%] h-[92%] rounded-full"
                    style={{ backgroundColor: APP_COLORS.bgBase }}
                  />
                  <img
                    src={logoImg}
                    alt="Jronix Emblem — Pull down for a Quote"
                    draggable={false}
                    className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full object-contain mix-blend-screen select-none pointer-events-none"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Left: Text & Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="lg:col-span-7 text-center sm:text-left"
          >
            <h1
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.85rem, 3.6vw, 3.1rem)",
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: APP_COLORS.textPrimary,
              }}
            >
              {heroData?.title || "We Build"}
              <br />
              <span
                style={{
                  background: APP_COLORS.textGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {displayed}
                <span
                  className="animate-pulse"
                  style={{ WebkitTextFillColor: APP_COLORS.secondary }}
                >
                  |
                </span>
              </span>
              <br />
              {heroData?.subtitle || "That Matters!"}
            </h1>

            <p
              className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed max-w-md mx-auto sm:mx-0"
              style={{ color: APP_COLORS.textMuted, fontFamily: "Inter, sans-serif" }}
            >
              {heroData?.description ||
                "From idea to launch — we craft high-performance apps, platforms, and AI systems that drive real business impact."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4 mt-6 sm:mt-8">
              <button
                onClick={() => scrollTo(heroData?.primaryButtonLink || "work")}
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: APP_COLORS.primaryGradient,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <span>{heroData?.primaryButtonText || "View Our Work"}</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => scrollTo(heroData?.secondaryButtonLink || "contact")}
                className="flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10"
                style={{
                  background: APP_COLORS.surfaceCard,
                  border: `1px solid ${APP_COLORS.borderSubtle}`,
                  fontFamily: "Inter, sans-serif",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Play size={13} fill="currentColor" />
                <span>{heroData?.secondaryButtonText || "Talk to Us"}</span>
              </button>
            </div>

            {/* Tech Stack Pills */}
            <div className="mt-7 sm:mt-11 flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-2.5">
              {techIcons.map((t) => (
                <div
                  key={t.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-white transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: APP_COLORS.surfaceCard,
                    border: `1px solid ${APP_COLORS.borderSubtle}`,
                    boxShadow: "0 4px 16px rgba(0,0,0,0.35)",
                    fontFamily: "Inter, sans-serif",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <img src={t.iconUrl} alt={t.name} className="w-4 h-4 object-contain" />
                  <span>{t.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Spacer column on desktop for hanging logo */}
          <div className="hidden lg:block lg:col-span-5" />
        </div>
      </div>
    </section>
  );
}
