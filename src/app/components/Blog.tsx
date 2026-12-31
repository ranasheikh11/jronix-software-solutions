import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, useInView } from "motion/react";
import { Clock, ArrowRight, Play, Video, Calendar, ChevronLeft, ChevronRight, PenTool } from "lucide-react";
import apiClient from "../../api/client";
import { APP_COLORS } from "../../core/appColor";

const blogThemes = [
  { color: "#38bdf8", border: "rgba(56, 189, 248, 0.6)", glow: "rgba(56, 189, 248, 0.28)", bg: "linear-gradient(155deg, rgba(14, 165, 233, 0.2) 0%, rgba(6, 18, 48, 0.92) 55%, rgba(4, 12, 32, 0.96) 100%)" },
  { color: "#a855f7", border: "rgba(168, 85, 247, 0.6)", glow: "rgba(168, 85, 247, 0.28)", bg: "linear-gradient(155deg, rgba(139, 92, 246, 0.22) 0%, rgba(14, 14, 48, 0.92) 55%, rgba(6, 10, 32, 0.96) 100%)" },
  { color: "#2dd4bf", border: "rgba(45, 212, 191, 0.6)", glow: "rgba(45, 212, 191, 0.28)", bg: "linear-gradient(155deg, rgba(20, 184, 166, 0.2) 0%, rgba(6, 28, 44, 0.92) 55%, rgba(4, 16, 32, 0.96) 100%)" },
];

function getYouTubeVideoId(url: string | null | undefined): string | null {
  if (!url || typeof url !== "string") return null;
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts|live)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match && match[1] ? match[1] : null;
}

function BlogCard({ post, index }: { post: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const theme = blogThemes[index % blogThemes.length];
  const slot = index % 3;
  const tiltClass =
    slot === 0
      ? "lg:[transform:perspective(900px)_rotateY(16deg)_scale(0.96)] hover:lg:[transform:perspective(900px)_rotateY(0deg)_scale(1)_translateY(-6px)]"
      : slot === 2
      ? "lg:[transform:perspective(900px)_rotateY(-16deg)_scale(0.96)] hover:lg:[transform:perspective(900px)_rotateY(0deg)_scale(1)_translateY(-6px)]"
      : "hover:-translate-y-1.5";

  let youtubeId = getYouTubeVideoId(post.youtubeUrl);
  if (!youtubeId && post.description) {
    youtubeId = getYouTubeVideoId(post.description);
  }
  const isVideo = Boolean(youtubeId);
  const displayImage =
    post.image ||
    (youtubeId
      ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
      : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800");

  const date = new Date(post.createdAt || new Date()).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: slot * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 ${tiltClass}`}
      style={{
        background: theme.bg,
        border: `1px solid ${hovered ? theme.color : theme.border}`,
        boxShadow: hovered
          ? `0 20px 50px ${theme.glow}, inset 0 0 22px ${theme.glow}`
          : `0 12px 32px rgba(2, 8, 23, 0.75), 0 0 24px ${theme.glow}`,
        backdropFilter: "blur(14px)",
        transformStyle: "preserve-3d",
      }}
      onClick={() => navigate(`/blog/${post._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top & Bottom glow flares */}
      <div
        className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] z-20"
        style={{ background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)` }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-6 right-6 h-[1.5px] z-20"
        style={{ background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)` }}
      />

      {/* Image */}
      <div className="relative overflow-hidden h-32 sm:h-48 shrink-0">
        <img
          src={displayImage}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(4,12,32,0.15) 0%, rgba(4,12,32,0.88) 100%)" }}
        />

        {/* YouTube Video Play Button Overlay */}
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-11 h-11 rounded-full flex items-center justify-center bg-red-600/90 text-white shadow-[0_0_24px_rgba(220,38,38,0.7)] border border-red-400/40">
              <Play size={18} className="fill-white translate-x-0.5" />
            </div>
          </div>
        )}

        {/* Date pill at top-left */}
        <div
          className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-md z-10"
          style={{
            background: "rgba(4, 12, 32, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            color: "#e2e8f0",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <Calendar size={11} className="text-sky-400" />
          <span>{date}</span>
        </div>

        {/* Video badge */}
        {isVideo && (
          <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md bg-red-500/20 border border-red-500/40 text-red-400 flex items-center gap-1 z-10">
            <Video size={10} /> VIDEO
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-5">
        {/* Category Pill */}
        {post.category && (
          <div className="mb-2.5">
            <span
              className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
              style={{
                background: `${theme.color}22`,
                border: `1px solid ${theme.color}45`,
                color: theme.color,
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: theme.color }} />
              {post.category}
            </span>
          </div>
        )}

        <h3
          className="font-bold mb-1.5 sm:mb-2 leading-snug line-clamp-2 text-sm sm:text-lg text-white group-hover:text-sky-300 transition-colors"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {post.title}
        </h3>

        <p
          className="text-[11px] sm:text-xs leading-relaxed flex-1 line-clamp-2 mb-3 sm:mb-4"
          style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
        >
          {post.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {post.authorImage && (
              <img
                src={post.authorImage}
                alt={post.authorName}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0"
                style={{ border: `1.5px solid ${theme.color}65` }}
              />
            )}
            <span className="text-[11px] sm:text-xs font-medium text-slate-200 truncate" style={{ fontFamily: "Inter, sans-serif" }}>
              {post.authorName || "JRonix Team"}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className="hidden sm:flex items-center gap-1 text-[11px] text-slate-300"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <Clock size={11} className="text-slate-400" />
              {post.readTime || "5 min read"}
            </span>
            <span
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5"
              style={{
                background: `${theme.color}28`,
                border: `1px solid ${theme.border}`,
                boxShadow: `0 0 12px ${theme.glow}`,
              }}
            >
              <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function BlogSkeleton() {
  return (
    <div
      className="rounded-2xl overflow-hidden animate-pulse"
      style={{ background: "rgba(6,18,48,0.6)", border: "1px solid rgba(56,189,248,0.2)" }}
    >
      <div className="h-32 sm:h-48" style={{ background: "rgba(255,255,255,0.04)" }} />
      <div className="p-4 sm:p-5 space-y-3">
        <div className="h-5 rounded-lg w-4/5" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div className="h-3 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }} />
        <div className="h-3 rounded-lg w-2/3" style={{ background: "rgba(255,255,255,0.04)" }} />
      </div>
    </div>
  );
}

export function Blog() {
  const [postsData, setPostsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [startIdx, setStartIdx] = useState(0);
  const navigate = useNavigate();
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await apiClient.get("/blogs");
        setPostsData(response.data);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (!loading && postsData.length === 0) return null;

  const visiblePosts =
    postsData.length <= 3
      ? postsData
      : [0, 1, 2].map((offset) => postsData[(startIdx + offset) % postsData.length]);

  const handlePrev = () => {
    if (postsData.length <= 3) return;
    setStartIdx((prev) => (prev - 1 + postsData.length) % postsData.length);
  };

  const handleNext = () => {
    if (postsData.length <= 3) return;
    setStartIdx((prev) => (prev + 1) % postsData.length);
  };

  return (
    <section id="blog" className="py-14 md:py-20 relative overflow-hidden border-b border-gray-700/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Centered Header with Right CTA */}
        <div ref={headingRef} className="relative text-center mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
            style={{
              color: "#7dd3fc",
              fontFamily: "Inter, sans-serif",
              background: "rgba(6, 20, 51, 0.85)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
            }}
          >
            <PenTool size={12} className="text-sky-400" />
            <span>Insights &amp; Ideas</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.5vw, 3.3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#ffffff" }}>From the </span>
            <span
              style={{
                background: APP_COLORS.textGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Blog
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.16 }}
            className="mt-3 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed"
            style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
          >
            Stay updated with the latest trends, tips, and insights from JRonix.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={headingInView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 h-[2px] w-20 rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, #38bdf8, #a855f7, transparent)",
              boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)",
              transformOrigin: "center",
            }}
          />

          {/* Right-aligned View All Blog Pill */}
          <div className="mt-5 md:mt-0 md:absolute md:right-0 md:bottom-0 flex justify-center">
            <button
              onClick={() => navigate("/blog")}
              className="group inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 rounded-full text-xs font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(6, 20, 51, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                boxShadow: "0 4px 20px rgba(2, 8, 23, 0.6)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span>View All Blog</span>
              <span className="w-6 h-6 rounded-full border border-sky-400/50 flex items-center justify-center text-sky-300 group-hover:translate-x-0.5 transition-transform">
                <ChevronRight size={13} />
              </span>
            </button>
          </div>
        </div>

        {/* 3-Card Carousel Row (2-column on mobile, 1st & 3rd tilted on desktop) */}
        <div className="relative flex items-center gap-3">
          {postsData.length > 3 && (
            <button
              onClick={handlePrev}
              aria-label="Previous blogs"
              className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center shrink-0 text-white transition-all hover:scale-110"
              style={{
                background: "rgba(6, 20, 51, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                boxShadow: "0 0 18px rgba(56, 189, 248, 0.25)",
              }}
            >
              <ChevronLeft size={18} />
            </button>
          )}

          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {[1, 2, 3].map((i) => (
                  <BlogSkeleton key={i} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 py-2">
                {visiblePosts.map((post, i) => (
                  <BlogCard key={`${post._id}-${i}`} post={post} index={i} />
                ))}
              </div>
            )}
          </div>

          {postsData.length > 3 && (
            <button
              onClick={handleNext}
              aria-label="Next blogs"
              className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center shrink-0 text-white transition-all hover:scale-110"
              style={{
                background: "rgba(6, 20, 51, 0.85)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                boxShadow: "0 0 18px rgba(56, 189, 248, 0.25)",
              }}
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
