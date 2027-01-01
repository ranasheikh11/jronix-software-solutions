import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, useInView } from "motion/react";
import { Clock, ArrowRight, Play, Video, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import apiClient from "../../api/client";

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
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col transition-colors duration-200 hover:border-white/25"
      style={{
        background: "#141418",
        border: "1px solid rgba(255, 255, 255, 0.14)", boxShadow: "0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 255, 255, 0.14)",
      }}
      onClick={() => navigate(`/blog/${post._id}`)}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-40 sm:h-52 shrink-0 bg-zinc-900">
        <img
          src={displayImage}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 45%, rgba(17, 17, 20, 0.85) 100%)" }}
        />

        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-11 h-11 rounded-full flex items-center justify-center bg-black/75 text-white border border-white/25">
              <Play size={17} className="fill-white translate-x-0.5" />
            </div>
          </div>
        )}

        <div
          className="absolute top-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-md z-10"
          style={{
            background: "rgba(9, 9, 11, 0.82)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            color: "#e4e4e7",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <Calendar size={11} className="text-zinc-400" />
          <span>{date}</span>
        </div>

        {isVideo && (
          <span className="absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-black/80 border border-white/15 text-zinc-200 flex items-center gap-1 z-10">
            <Video size={10} /> VIDEO
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-6">
        {post.category && (
          <span
            className="text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
          >
            {post.category}
          </span>
        )}

        <h3
          className="font-semibold mb-2 leading-snug line-clamp-2 text-base sm:text-lg text-white group-hover:text-pink-400 transition-colors"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {post.title}
        </h3>

        <p
          className="text-xs sm:text-sm leading-relaxed flex-1 line-clamp-2 mb-4 text-zinc-400"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {post.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3.5 border-t border-pink-500/20 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {post.authorImage && (
              <img
                src={post.authorImage}
                alt={post.authorName}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0 border border-white/15"
              />
            )}
            <span className="text-xs font-medium text-zinc-300 truncate" style={{ fontFamily: "Inter, sans-serif" }}>
              {post.authorName || "JRonix Team"}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className="hidden sm:flex items-center gap-1 text-[11px] text-zinc-500"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <Clock size={11} />
              {post.readTime || "5 min read"}
            </span>
            <ArrowRight size={15} className="text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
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
      style={{ background: "#141418", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <div className="h-40 sm:h-52 bg-white/[0.04]" />
      <div className="p-5 space-y-3">
        <div className="h-5 rounded-lg w-4/5 bg-white/[0.06]" />
        <div className="h-3 rounded-lg bg-white/[0.04]" />
        <div className="h-3 rounded-lg w-2/3 bg-white/[0.04]" />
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
    <section
      id="blog"
      className="py-20 md:py-28 relative overflow-hidden border-t border-pink-500/20"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Clean Editorial Header */}
        <div ref={headingRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: "#ff7a00", fontFamily: "Inter, sans-serif" }}
            >
              Insights &amp; Ideas
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 }}
              className="text-3xl sm:text-5xl font-bold text-white tracking-tight"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              From the <span style={{ background: "linear-gradient(90deg, #a855f7 0%, #ec4899 55%, #ff7a00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Blog</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 }}
              className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Engineering notes, product guides, and perspectives from the JRonix team.
            </motion.p>
          </div>

          <div className="flex items-center gap-3">
            {postsData.length > 3 && (
              <div className="hidden lg:flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  aria-label="Previous blogs"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  style={{
                    background: "#141418",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next blogs"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  style={{
                    background: "#141418",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            <button
              onClick={() => navigate("/blog")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
              style={{
                background: "#141418",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span>View All Articles</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Clean 3-Card Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[1, 2, 3].map((i) => (
              <BlogSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visiblePosts.map((post, i) => (
              <BlogCard key={`${post._id}-${i}`} post={post} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
