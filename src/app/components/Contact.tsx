import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, CheckCircle2, ArrowRight, User, Settings, Wallet, MessageSquare } from "lucide-react";
import apiClient from "../../api/client";
import contactBg from "../../imports/contact_bg.jpg";

const services = ["App Development", "Web Development", "AI Development", "UI/UX Design", "WordPress", "Other"];
const budgets = ["< $500", "$500 – $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000+"];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contactInfo, setContactInfo] = useState<any>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", budget: "", message: "" });
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const res = await apiClient.get("/contact/info");
        setContactInfo(res.data);
      } catch (err) {
        console.error("Failed to fetch contact info", err);
      }
    };
    fetchInfo();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post("/contact/messages", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: form.service || "Other",
        budget: form.budget || "Not specified",
        projectDetails: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const infoItems = [
    { icon: Mail, label: "Email Us", value: contactInfo?.email || "jronix16@gmail.com", color: "#818cf8", hint: "Drop us an email anytime." },
    { icon: Phone, label: "Call Us", value: contactInfo?.whatsapp || "+8801676-273071", color: "#34d399", hint: "Mon – Sat, 9AM – 8PM" },
    { icon: MapPin, label: "Our Location", value: contactInfo?.location || "Dhaka, 1219", color: "#ec4899", hint: "Bangladesh" },
    { icon: Clock, label: "Business Hours", value: contactInfo?.businessHours || "Sat – Thu, 9am – 6pm GMT+6", color: "#fb923c", hint: "" },
  ];

  return (
    <section id="contact" className="py-14 md:py-24 relative overflow-hidden border-t border-b border-gray-700/70">
      {/* Custom Background Image */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(${contactBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Subtle Dark Overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(2, 8, 26, 0.52) 0%, rgba(3, 12, 34, 0.42) 50%, rgba(2, 8, 26, 0.62) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 text-xs font-medium px-4 py-1.5 rounded-full mb-4"
            style={{
              color: "#7dd3fc",
              fontFamily: "Inter, sans-serif",
              background: "rgba(6, 20, 51, 0.85)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
            }}
          >
            <Send size={12} className="text-sky-400" />
            <span>Get In Touch</span>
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
            <span style={{ color: "#ffffff" }}>Let&apos;s Build </span>
            <span
              style={{
                background: "linear-gradient(90deg, #38bdf8 0%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Together
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18 }}
            className="mt-3 text-xs sm:text-sm max-w-md mx-auto leading-relaxed"
            style={{ color: "#cbd5e1", fontFamily: "Inter, sans-serif" }}
          >
            Ready to start your next project? Tell us about it, and we&apos;ll get back to you within 24 hours.
          </motion.p>
        </div>

        {/* Content Grid — leaves space on far right on XL screens for the 3D envelope graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Form — Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div
              className="relative rounded-3xl p-5 sm:p-7 overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(8, 22, 58, 0.86) 0%, rgba(5, 14, 38, 0.92) 100%)",
                border: "1.5px solid rgba(56, 189, 248, 0.55)",
                backdropFilter: "blur(18px)",
                boxShadow: "0 20px 50px rgba(2, 8, 23, 0.75), 0 0 36px rgba(37, 99, 235, 0.28), inset 0 0 24px rgba(56, 189, 248, 0.08)",
              }}
            >
              <div
                className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[2px]"
                style={{ background: "linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.9), transparent)" }}
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-14 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                    style={{ background: "rgba(52,211,153,0.12)", border: "2px solid rgba(52,211,153,0.35)" }}
                  >
                    <CheckCircle2 size={32} style={{ color: "#34d399" }} />
                  </div>
                  <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm max-w-xs text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                    We&apos;ll review your message and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", service: "", budget: "", message: "" });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold bg-sky-500/20 border border-sky-400/40 text-sky-300"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 relative z-10">
                  <div className="flex items-center gap-3.5 mb-2">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: "linear-gradient(135deg, rgba(139, 92, 246, 0.45), rgba(59, 130, 246, 0.35))",
                        border: "1px solid rgba(167, 139, 250, 0.55)",
                        boxShadow: "0 0 18px rgba(139, 92, 246, 0.35)",
                      }}
                    >
                      <MessageSquare size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
                        Send us a message
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        We&apos;d love to hear about your project and ideas.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        required
                        placeholder="Your Name *"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/80 border border-sky-400/25 focus:border-sky-400 focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        required
                        type="email"
                        placeholder="Email Address *"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/80 border border-sky-400/25 focus:border-sky-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      placeholder="Phone (optional)"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/80 border border-sky-400/25 focus:border-sky-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="relative">
                      <Settings size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-white bg-[#040d24]/80 border border-sky-400/25 focus:border-sky-400 focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="" disabled className="bg-[#040d24]">
                          Service Needed
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-[#040d24]">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="relative">
                      <Wallet size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <select
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-white bg-[#040d24]/80 border border-sky-400/25 focus:border-sky-400 focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="" disabled className="bg-[#040d24]">
                          Estimated Budget
                        </option>
                        {budgets.map((b) => (
                          <option key={b} value={b} className="bg-[#040d24]">
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="relative">
                    <MessageSquare size={15} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" />
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project — goals, timeline, tech preferences..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-400 bg-[#040d24]/80 border border-sky-400/25 focus:border-sky-400 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2.5 py-3.5 rounded-full text-sm font-semibold text-white transition-all disabled:opacity-50 mt-1"
                    style={{
                      background: "linear-gradient(90deg, #38bdf8 0%, #6366f1 50%, #a855f7 100%)",
                      boxShadow: "0 8px 28px rgba(56, 189, 248, 0.35)",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info Cards — Middle/Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col gap-3.5"
          >
            {infoItems.map(({ icon: Icon, label, value, color, hint }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "rgba(6, 18, 48, 0.82)",
                  border: "1px solid rgba(56, 189, 248, 0.25)",
                  backdropFilter: "blur(14px)",
                  boxShadow: "0 8px 24px rgba(2, 8, 23, 0.55)",
                }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `${color}20`,
                      border: `1px solid ${color}50`,
                      boxShadow: `0 0 14px ${color}25`,
                    }}
                  >
                    <Icon size={19} style={{ color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                      {label}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white truncate" style={{ fontFamily: "Inter, sans-serif" }}>
                      {value}
                    </p>
                    {hint && (
                      <p className="text-[10px] text-slate-400 truncate" style={{ fontFamily: "Inter, sans-serif" }}>
                        {hint}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/75 group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.04)" }}
                >
                  <ArrowRight size={13} />
                </span>
              </motion.div>
            ))}

            {/* Glowing WhatsApp Pill */}
            <motion.a
              href={`https://wa.me/${(contactInfo?.whatsapp || "+8801676273071").replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-full transition-all mt-1"
              style={{
                background: "linear-gradient(90deg, rgba(6, 48, 42, 0.9), rgba(6, 28, 38, 0.92))",
                border: "1.5px solid rgba(52, 211, 153, 0.65)",
                boxShadow: "0 8px 28px rgba(16, 185, 129, 0.25), inset 0 0 16px rgba(52, 211, 153, 0.12)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #22c55e, #10b981)",
                    boxShadow: "0 0 16px rgba(34, 197, 94, 0.55)",
                  }}
                >
                  <MessageCircle size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
                    Chat on WhatsApp
                  </div>
                  <div className="text-[11px] text-emerald-200/80" style={{ fontFamily: "Inter, sans-serif" }}>
                    Quick support on WhatsApp
                  </div>
                </div>
              </div>
              <ArrowRight size={16} className="text-emerald-300 mr-1" />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${(contactInfo?.whatsapp || "+8801676273071").replace(/\D/g, "")}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center z-40 transition-all duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #075e54, #25d366)",
          boxShadow: "0 0 25px rgba(37,211,102,0.4), 0 4px 16px rgba(0,0,0,0.4)",
        }}
      >
        <MessageCircle size={24} style={{ color: "#fff" }} />
      </a>
    </section>
  );
}
