import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  User,
  DollarSign,
  Smartphone,
  Globe,
  Cpu,
  Palette,
  Layers,
  Sparkles,
  Zap,
  MessageSquare,
} from "lucide-react";
import apiClient from "../../api/client";
import contactNeonBg from "../../imports/contact_neon_bg.jpg";
import { APP_COLORS } from "../../core/appColor";

const services = [
  { label: "App Development", icon: Smartphone },
  { label: "Web Development", icon: Globe },
  { label: "AI Development", icon: Cpu },
  { label: "UI/UX Design", icon: Palette },
  { label: "WordPress", icon: Layers },
  { label: "Other", icon: Sparkles },
];
const budgets = ["< $500", "$500 – $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000+"];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [contactInfo, setContactInfo] = useState<any>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "App Development", budget: "", message: "" });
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

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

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

  const emailAddress = contactInfo?.email || "jronix16@gmail.com";
  const phoneDisplay = contactInfo?.whatsapp || "+8801676-273071";
  const whatsappDigits = phoneDisplay.replace(/\D/g, "");
  const locationText = contactInfo?.location || "Dhaka 1219, Bangladesh";
  const businessHours = contactInfo?.businessHours || "Sat – Thu, 9am – 6pm GMT+6";

  const infoItems = [
    { key: "email", label: "EMAIL", value: emailAddress, icon: Mail, color: "#ec4899", href: `mailto:${emailAddress}` },
    { key: "phone", label: "PHONE", value: phoneDisplay, icon: Phone, color: "#ec4899", href: `tel:${phoneDisplay.replace(/\s+/g, "")}` },
    { key: "office", label: "OFFICE", value: locationText, icon: MapPin, color: "#ec4899" },
    { key: "hours", label: "HOURS", value: businessHours, icon: Clock, color: "#ff7a00" },
  ];

  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden border-t border-pink-500/20"
      style={{ backgroundColor: APP_COLORS.bgBase }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url(${contactNeonBg})` }}
      />
      {/* Balanced Readability Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(9, 9, 11, 0.8) 0%, rgba(9, 9, 11, 0.8) 50%, rgba(9, 9, 11, 0.8) 100%)",
        }}
      />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Branded Contact Info */}
          <div ref={headingRef} className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.16em] uppercase mb-5"
              style={{
                background: "rgba(20, 20, 24, 0.82)",
                border: `1px solid ${APP_COLORS.borderSubtle}`,
                color: "#e4e4e7",
                fontFamily: "Inter, sans-serif",
                backdropFilter: "blur(10px)",
              }}
            >
              <Send size={12} className="text-zinc-400" />
              <span>Get In Touch</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 }}
              className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Let&apos;s build something{" "}
              <span
                style={{
                  background: APP_COLORS.textGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                meaningful
              </span>{" "}
              together.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 }}
              className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-md"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Tell us about your project goals, timeline, and scope. A senior engineer or product lead will reply within 24 hours.
            </motion.p>

            {/* Glass Contact Info Stack */}
            <div className="mt-8 flex flex-col gap-2.5 max-w-md">
              {infoItems.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-200 hover:border-zinc-400/50"
                    style={{
                      background: "rgba(20, 20, 24, 0.78)",
                      border: `1px solid ${APP_COLORS.borderSubtle}`,
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          background: `${item.color}22`,
                          border: `1px solid ${item.color}45`,
                        }}
                      >
                        <Icon size={16} style={{ color: item.color }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a href={item.href} className="text-sm font-medium text-white hover:text-zinc-300 transition-colors truncate block">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-white truncate">{item.value}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      aria-label={`Copy ${item.label}`}
                      className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                    >
                      {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Direct WhatsApp Action */}
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
              style={{
                background: "rgba(20, 20, 24, 0.85)",
                border: "1px solid rgba(34, 197, 94, 0.5)",
                boxShadow: "0 8px 24px rgba(22, 163, 74, 0.22)",
                backdropFilter: "blur(10px)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center">
                <MessageCircle size={13} className="text-emerald-400" />
              </span>
              <span>Chat directly on WhatsApp</span>
              <ArrowRight size={15} className="text-emerald-300" />
            </a>
          </div>

          {/* Right Column — Translucent Glassmorphism Project Inquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div
              className="rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(20, 20, 24, 0.78) 0%, rgba(17, 17, 20, 0.86) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                boxShadow: "0 24px 64px rgba(9, 9, 11, 0.82), 0 0 42px rgba(255, 255, 255, 0.14)",
                backdropFilter: "blur(20px)",
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5 bg-emerald-500/15 border border-emerald-500/35">
                    <CheckCircle2 size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                    Message received
                  </h3>
                  <p className="mt-2 text-sm max-w-sm text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                    Thank you for reaching out. We&apos;ll review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", service: "App Development", budget: "", message: "" });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold text-white transition-transform hover:scale-105"
                    style={{ background: APP_COLORS.primaryGradient }}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex items-center gap-3.5 pb-4 border-b border-pink-500/20">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: APP_COLORS.primaryGradient,
                        boxShadow: `0 6px 20px ${APP_COLORS.primaryGlow}`,
                      }}
                    >
                      <MessageSquare size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                        Project Inquiry
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Share a few details so we can prepare for a productive conversation.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Your Name *
                      </label>
                      <div className="relative">
                        <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          required
                          placeholder="e.g. Alex Rahman"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm text-white placeholder:text-slate-400 bg-[#09090b]/70 border border-white/15 focus:border-zinc-400 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          required
                          type="email"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm text-white placeholder:text-slate-400 bg-[#09090b]/70 border border-white/15 focus:border-zinc-400 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Phone / WhatsApp <span className="text-slate-400">(optional)</span>
                      </label>
                      <div className="relative">
                        <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          placeholder="+880 1XXX-XXXXXX"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm text-white placeholder:text-slate-400 bg-[#09090b]/70 border border-white/15 focus:border-zinc-400 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Estimated Budget
                      </label>
                      <div className="relative">
                        <DollarSign size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <select
                          value={form.budget}
                          onChange={(e) => setForm({ ...form, budget: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm text-white bg-[#09090b]/70 border border-white/15 focus:border-zinc-400 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="" disabled className="bg-[#09090b]">
                            Select a range
                          </option>
                          {budgets.map((b) => (
                            <option key={b} value={b} className="bg-[#09090b]">
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Service Selection Pills */}
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
                      What are you looking to build?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => {
                        const SIcon = s.icon;
                        const active = form.service === s.label;
                        return (
                          <button
                            key={s.label}
                            type="button"
                            onClick={() => setForm({ ...form, service: active ? "" : s.label })}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
                            style={{
                              background: active ? APP_COLORS.primaryGradient : "rgba(9, 9, 11, 0.72)",
                              color: "#ffffff",
                              border: active ? `1px solid ${APP_COLORS.borderGlow}` : "1px solid rgba(255,255,255,0.14)",
                              boxShadow: active ? `0 4px 16px ${APP_COLORS.primaryGlow}` : "none",
                              fontFamily: "Inter, sans-serif",
                            }}
                          >
                            <SIcon size={12} />
                            <span>{s.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project — goals, timeline, and key features..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-400 bg-[#09090b]/70 border border-white/15 focus:border-zinc-400 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                      <Zap size={13} className="text-pink-400" />
                      Typical response time: under 24 hours
                    </span>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] disabled:opacity-50"
                      style={{
                        background: APP_COLORS.primaryGradient,
                        boxShadow: `0 10px 30px ${APP_COLORS.primaryGlow}`,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Send Message</span>
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${whatsappDigits}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 w-13 h-13 rounded-full flex items-center justify-center z-40 transition-transform duration-200 hover:scale-105 shadow-lg"
        style={{
          background: "#16a34a",
        }}
      >
        <MessageCircle size={22} style={{ color: "#fff" }} />
      </a>
    </section>
  );
}
