import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Star, Quote, ShieldCheck, CheckCircle2 } from "lucide-react";
import apiClient from "../../api/client";
import ourStoryBg from "../../imports/our_story_bg.jpg";

function ReviewCard({ review }: { review: any }) {
  return (
    <div
      className="relative flex flex-col p-6 rounded-2xl flex-shrink-0"
      style={{
        width: "360px",
        background: "rgba(10,25,50,0.5)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid var(--primary-accent-glow)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      {/* Quote icon */}
      <Quote size={20} style={{ color: "var(--primary-accent)", opacity: 0.45, marginBottom: 12 }} />

      {/* Stars */}
      <div className="flex gap-1 mb-3">
        {Array.from({ length: review.rating || 5 }).map((_, j) => (
          <Star key={j} size={13} fill="#fbbf24" style={{ color: "#fbbf24" }} />
        ))}
      </div>

      {/* Text */}
      <p className="text-sm leading-relaxed flex-1 mb-5" style={{ color: "#c8dff0", fontFamily: "Inter, sans-serif" }}>
        "{review.reviewText || review.text}"
      </p>

      {/* Divider */}
      <div className="h-px mb-4" style={{ background: "linear-gradient(90deg, var(--primary-accent), transparent)" }} />

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={review.clientImage || review.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.clientName || review.name || "Client")}&background=0d1f3c&color=38bdf8`}
          alt={review.clientName || review.name}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          style={{ border: "1.5px solid var(--primary-accent)" }}
        />
        <div>
          <p style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "15px", color: "#e8f4ff" }}>
            {review.clientName || review.name} <span>{review.flag}</span>
          </p>
          <p className="text-xs" style={{ color: "#7aa8cc", fontFamily: "Inter, sans-serif" }}>{review.clientRole || review.role}</p>
        </div>
      </div>
    </div>
  );
}

// Executive Spotlight Testimonial matching screenshot
function ExecutiveSpotlightReview({ review }: { review: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto relative rounded-3xl p-6 sm:p-9 md:p-10 overflow-visible"
      style={{
        background: "linear-gradient(135deg, rgba(8, 20, 52, 0.88) 0%, rgba(5, 12, 34, 0.94) 100%)",
        border: "1.5px solid rgba(139, 92, 246, 0.65)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 20px 60px rgba(2, 8, 23, 0.75), 0 0 38px rgba(139, 92, 246, 0.28), inset 0 0 24px rgba(56, 189, 248, 0.08)",
      }}
    >
      {/* Top & Bottom subtle light flares */}
      <div
        className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.95), transparent)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 right-1/4 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.9), transparent)" }}
      />

      {/* Floating Purple Quote Icon on top-right */}
      <div
        className="hidden sm:flex absolute -top-5 -right-3 w-12 h-12 rounded-2xl items-center justify-center shadow-xl z-20"
        style={{
          background: "linear-gradient(135deg, #a855f7, #6366f1)",
          boxShadow: "0 0 24px rgba(168, 85, 247, 0.55)",
        }}
      >
        <Quote size={22} className="text-white fill-white" />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {Array.from({ length: review.rating || 5 }).map((_, j) => (
              <Star key={j} size={18} fill="#fbbf24" style={{ color: "#fbbf24" }} />
            ))}
          </div>
          <span className="text-xs sm:text-sm font-semibold text-white ml-2" style={{ fontFamily: "Inter, sans-serif" }}>
            5.0 / 5.0
          </span>
        </div>

        <span
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: "rgba(16, 185, 129, 0.14)",
            border: "1px solid rgba(52, 211, 153, 0.4)",
            color: "#34d399",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <ShieldCheck size={14} />
          <span>Verified Client (Testimonial)</span>
        </span>
      </div>

      <div className="relative mb-8">
        <p
          className="text-base sm:text-xl font-normal leading-relaxed text-white"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          &ldquo;{review.reviewText || review.text}&rdquo;
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-6 border-t border-white/10">
        <div className="flex items-center gap-3.5">
          <img
            src={review.clientImage || review.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.clientName || review.name || "Client")}&background=0d1f3c&color=38bdf8`}
            alt={review.clientName || review.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-sky-400/60"
          />
          <div>
            <h4
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "16px", color: "#ffffff" }}
              className="flex items-center gap-2"
            >
              <span>{review.clientName || review.name}</span>
              {review.flag && <span>{review.flag}</span>}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
              {review.clientRole || review.role || "Executive Leadership"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 size={14} /> High Reliability
          </span>
          <span className="text-white/20">|</span>
          <span className="flex items-center gap-1.5 text-purple-300">
            <ShieldCheck size={14} className="text-purple-400" /> Top Reviewer
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function TrackWithPause({ loopedReviews, totalWidth }: { loopedReviews: any[]; totalWidth: number }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(1,5,21,0.9), transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(270deg, rgba(1,5,21,0.9), transparent)" }} />

      <motion.div
        className="flex gap-5"
        style={{ width: `${totalWidth * 2}px` }}
        animate={{ x: paused ? undefined : [0, -totalWidth] }}
        transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
      >
        {loopedReviews.map((review, i) => (
          <ReviewCard key={`${review._id || review.id}-${i}`} review={review} />
        ))}
      </motion.div>
    </div>
  );
}

export function Testimonials() {
  const [reviewsData, setReviewsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await apiClient.get('/reviews');
        setReviewsData(response.data || []);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  if (reviewsData.length === 0) return null;

  const loopedReviews = [...reviewsData, ...reviewsData];
  const totalWidth = reviewsData.length * (360 + 20);

  return (
    <section id="testimonials" className="py-14 md:py-24 relative overflow-hidden border-t border-b border-gray-700/70">
      {/* Background Image matching 2nd section */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(${ourStoryBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Overlay matching 2nd section */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(2, 8, 26, 0.65) 0%, rgba(3, 12, 34, 0.52) 50%, rgba(2, 8, 26, 0.72) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-12"
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
            style={{
              color: "#7dd3fc",
              fontFamily: "Inter, sans-serif",
              background: "rgba(6, 20, 51, 0.85)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
            }}
          >
            <Star size={12} className="text-sky-400" fill="currentColor" />
            <span>Client Reviews</span>
          </div>

          <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4.5vw, 3.35rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            <span style={{ color: "#ffffff" }}>What Our </span>
            <span style={{ background: "linear-gradient(90deg, #38bdf8 0%, #a855f7 60%, #ec4899 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Clients Say
            </span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm max-w-lg mx-auto text-slate-300 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Direct feedback from founders and tech leaders who partner with JRonix to ship mission-critical software.
          </p>
        </motion.div>

        {/* Reviews Display */}
        {reviewsData.length === 1 ? (
          <ExecutiveSpotlightReview review={reviewsData[0]} />
        ) : reviewsData.length <= 3 ? (
          <div className="flex justify-center gap-6 max-w-7xl mx-auto flex-wrap">
            {reviewsData.map((review, i) => (
              <ReviewCard key={`${review._id || review.id}-${i}`} review={review} />
            ))}
          </div>
        ) : (
          <TrackWithPause loopedReviews={loopedReviews} totalWidth={totalWidth} />
        )}

      </div>
    </section>
  );
}
