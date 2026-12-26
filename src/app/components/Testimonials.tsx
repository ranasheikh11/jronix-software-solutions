import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ShieldCheck, CheckCircle2, Plus, X, Upload, User, Briefcase, MessageSquare } from "lucide-react";
import apiClient from "../../api/client";
import ourStoryBg from "../../imports/our_story_bg.jpg";

function ReviewCard({ review }: { review: any }) {
  return (
    <div
      className="relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl w-full h-full"
      style={{
        background: "linear-gradient(135deg, rgba(8, 20, 52, 0.88) 0%, rgba(5, 12, 34, 0.94) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(139, 92, 246, 0.5)",
        boxShadow: "0 12px 32px rgba(2, 8, 23, 0.65), 0 0 24px rgba(139, 92, 246, 0.18)",
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex gap-1">
            {Array.from({ length: review.rating || 5 }).map((_, j) => (
              <Star key={j} size={13} fill="#fbbf24" style={{ color: "#fbbf24" }} />
            ))}
          </div>
          <Quote size={18} className="text-purple-400/60" />
        </div>

        <p className="text-xs sm:text-sm leading-relaxed mb-5 text-slate-200" style={{ fontFamily: "Inter, sans-serif" }}>
          &ldquo;{review.reviewText || review.text}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-white/10 flex items-center gap-3">
        <img
          src={
            review.clientImage ||
            review.img ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(review.clientName || review.name || "Client")}&background=0d1f3c&color=38bdf8`
          }
          alt={review.clientName || review.name}
          className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-sky-400/50"
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-white truncate" style={{ fontFamily: "Inter, sans-serif" }}>
            {review.clientName || review.name} {review.flag && <span>{review.flag}</span>}
          </p>
          <p className="text-[11px] text-slate-300 truncate" style={{ fontFamily: "Inter, sans-serif" }}>
            {review.clientRole || review.role || "Client"}
          </p>
        </div>
      </div>
    </div>
  );
}

// Executive Spotlight Testimonial when there is 1 review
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
            {Number(review.rating || 5).toFixed(1)} / 5.0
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
            src={
              review.clientImage ||
              review.img ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(review.clientName || review.name || "Client")}&background=0d1f3c&color=38bdf8`
            }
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
              {review.clientRole || review.role || "Client"}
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
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(2,8,26,0.9), transparent)" }} />
      <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(270deg, rgba(2,8,26,0.9), transparent)" }} />

      <motion.div
        className="flex gap-5"
        style={{ width: `${totalWidth * 2}px` }}
        animate={{ x: paused ? undefined : [0, -totalWidth] }}
        transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
      >
        {loopedReviews.map((review, i) => (
          <div key={`${review._id || review.id}-${i}`} className="w-[300px] sm:w-[360px] shrink-0">
            <ReviewCard review={review} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Testimonials() {
  const [reviewsData, setReviewsData] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [form, setForm] = useState({
    clientName: "",
    clientRole: "",
    clientImage: "",
    rating: 5,
    reviewText: "",
  });

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await apiClient.get("/reviews");
        setReviewsData(response.data || []);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const uploadData = new FormData();
    uploadData.append("image", file);

    setUploading(true);
    try {
      const res = await fetch("https://jronix-software-solutions-backend-gold.vercel.app/api/upload", {
        method: "POST",
        body: uploadData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      setForm((prev) => ({ ...prev, clientImage: data.url }));
    } catch (error: any) {
      alert("Photo upload failed: " + (error.message || "Try again"));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.reviewText.trim()) return;

    setSubmitting(true);
    try {
      const res = await apiClient.post("/reviews", {
        clientName: form.clientName.trim(),
        clientRole: form.clientRole.trim() || "Client",
        clientImage: form.clientImage.trim(),
        rating: form.rating,
        reviewText: form.reviewText.trim(),
      });
      setReviewsData((prev) => [res.data, ...prev]);
      setForm({ clientName: "", clientRole: "", clientImage: "", rating: 5, reviewText: "" });
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setModalOpen(false);
      }, 1500);
    } catch (error: any) {
      alert("Failed to submit review: " + (error?.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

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

          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.5vw, 3.35rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#ffffff" }}>What Our </span>
            <span
              style={{
                background: "linear-gradient(90deg, #38bdf8 0%, #a855f7 60%, #ec4899 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Clients Say
            </span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm max-w-lg mx-auto text-slate-300 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Direct feedback from founders and tech leaders who partner with JRonix to ship mission-critical software.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => {
                setSubmitSuccess(false);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(90deg, #38bdf8 0%, #8b5cf6 100%)",
                boxShadow: "0 8px 26px rgba(56, 189, 248, 0.35)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <Plus size={16} />
              <span>Submit Your Review</span>
            </button>
          </div>
        </motion.div>

        {/* Reviews Display */}
        {reviewsData.length === 0 ? null : reviewsData.length === 1 ? (
          <ExecutiveSpotlightReview review={reviewsData[0]} />
        ) : reviewsData.length <= 3 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 max-w-6xl mx-auto">
            {reviewsData.map((review, i) => (
              <ReviewCard key={`${review._id || review.id}-${i}`} review={review} />
            ))}
          </div>
        ) : (
          <TrackWithPause loopedReviews={loopedReviews} totalWidth={totalWidth} />
        )}
      </div>

      {/* Submit Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl p-6 sm:p-7 relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(8, 22, 58, 0.96) 0%, rgba(5, 14, 38, 0.98) 100%)",
                border: "1.5px solid rgba(56, 189, 248, 0.5)",
                boxShadow: "0 24px 60px rgba(2, 8, 23, 0.85), 0 0 38px rgba(56, 189, 248, 0.25)",
              }}
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white bg-white/10"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {submitSuccess ? (
                <div className="py-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "Inter, sans-serif" }}>
                    Review Published!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                    Thank you! Your review is now live on our website.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                      Submit Your Review
                    </h3>
                    <p className="text-xs text-slate-300 mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
                      Share your experience with JRonix — it publishes instantly!
                    </p>
                  </div>

                  {/* Rating Stars */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Rating</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, rating: star }))}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            size={22}
                            fill={star <= form.rating ? "#fbbf24" : "transparent"}
                            style={{ color: star <= form.rating ? "#fbbf24" : "#475569" }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        placeholder="Your Name *"
                        value={form.clientName}
                        onChange={(e) => setForm((prev) => ({ ...prev, clientName: e.target.value }))}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/85 border border-sky-400/25 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div className="relative">
                      <Briefcase size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        placeholder="Role / Company (optional)"
                        value={form.clientRole}
                        onChange={(e) => setForm((prev) => ({ ...prev, clientRole: e.target.value }))}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/85 border border-sky-400/25 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Optional Photo Upload */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Photo (Optional)</label>
                    <div className="flex items-center gap-3">
                      {form.clientImage && (
                        <img
                          src={form.clientImage}
                          alt="Preview"
                          className="w-10 h-10 rounded-full object-cover border border-sky-400/50 shrink-0"
                        />
                      )}
                      <label className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-sky-300 bg-sky-500/15 border border-sky-400/35 hover:bg-sky-500/25 cursor-pointer transition-colors">
                        <Upload size={14} />
                        <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          disabled={uploading}
                          className="hidden"
                        />
                      </label>
                      {form.clientImage && (
                        <button
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, clientImage: "" }))}
                          className="text-xs text-slate-400 hover:text-white"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Review Description */}
                  <div className="relative">
                    <MessageSquare size={15} className="absolute left-3.5 top-3 text-slate-400" />
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your review... *"
                      value={form.reviewText}
                      onChange={(e) => setForm((prev) => ({ ...prev, reviewText: e.target.value }))}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/85 border border-sky-400/25 focus:border-sky-400 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || uploading}
                    className="w-full py-3 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.01] disabled:opacity-50"
                    style={{
                      background: "linear-gradient(90deg, #38bdf8 0%, #8b5cf6 100%)",
                      boxShadow: "0 8px 24px rgba(56, 189, 248, 0.35)",
                    }}
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
