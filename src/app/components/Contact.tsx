import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import apiClient from "../../api/client";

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

  const emailAddress = contactInfo?.email || "jronix16@gmail.com";
  const phoneDisplay = contactInfo?.whatsapp || "+8801676-273071";
  const whatsappDigits = phoneDisplay.replace(/\D/g, "");
  const locationText = contactInfo?.location || "Dhaka 1219, Bangladesh";
  const businessHours = contactInfo?.businessHours || "Sat – Thu, 9am – 6pm GMT+6";

  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden border-t border-white/10"
      style={{ backgroundColor: "#09090b" }}
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Editorial Studio Info */}
          <div ref={headingRef} className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ color: "#f59e0b", fontFamily: "Inter, sans-serif" }}
            >
              Get In Touch
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 }}
              className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Let&apos;s build something{" "}
              <span style={{ color: "#f59e0b" }}>meaningful</span> together.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 }}
              className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-md"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Tell us about your product goals, timeline, and scope. A senior engineer or product lead will reply within 24 hours.
            </motion.p>

            {/* Clean Architectural Contact Directory */}
            <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center justify-between py-4 group transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail size={17} className="text-zinc-400 group-hover:text-white transition-colors shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">Email</p>
                    <p className="text-sm font-medium text-white truncate">{emailAddress}</p>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-zinc-500 group-hover:text-white transition-colors shrink-0" />
              </a>

              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, "")}`}
                className="flex items-center justify-between py-4 group transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Phone size={17} className="text-zinc-400 group-hover:text-white transition-colors shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">Phone</p>
                    <p className="text-sm font-medium text-white truncate">{phoneDisplay}</p>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-zinc-500 group-hover:text-white transition-colors shrink-0" />
              </a>

              <div className="flex items-center gap-3.5 py-4">
                <MapPin size={17} className="text-zinc-400 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">Office</p>
                  <p className="text-sm font-medium text-white">{locationText}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 py-4">
                <Clock size={17} className="text-zinc-400 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">Hours</p>
                  <p className="text-sm font-medium text-white">{businessHours}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 px-5 py-3 rounded-xl text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
              style={{
                background: "#111114",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Chat directly on WhatsApp</span>
              <ArrowRight size={15} className="text-zinc-400" />
            </a>
          </div>

          {/* Right Column — Clean Matte Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div
              className="rounded-2xl p-6 sm:p-8 lg:p-10"
              style={{
                background: "#111114",
                border: "1px solid rgba(255, 255, 255, 0.09)",
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5 bg-emerald-500/10 border border-emerald-500/30">
                    <CheckCircle2 size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                    Message received
                  </h3>
                  <p className="mt-2 text-sm max-w-sm text-zinc-400" style={{ fontFamily: "Inter, sans-serif" }}>
                    Thank you for reaching out. We&apos;ll review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", service: "", budget: "", message: "" });
                    }}
                    className="mt-6 px-5 py-2.5 rounded-lg text-xs font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="pb-4 border-b border-white/10">
                    <h3 className="text-xl font-semibold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                      Project Inquiry
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
                      Share a few details so we can prepare for a productive conversation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Your Name *
                      </label>
                      <input
                        required
                        placeholder="e.g. Alex Rahman"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white placeholder:text-zinc-500 bg-[#09090b] border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white placeholder:text-zinc-500 bg-[#09090b] border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Phone / WhatsApp <span className="text-zinc-500">(optional)</span>
                      </label>
                      <input
                        placeholder="+880 1XXX-XXXXXX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white placeholder:text-zinc-500 bg-[#09090b] border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                        Estimated Budget
                      </label>
                      <select
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white bg-[#09090b] border border-white/10 focus:border-white/30 focus:outline-none transition-colors cursor-pointer"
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

                  {/* Interactive Service Selection Pills */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
                      What are you looking to build?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => {
                        const active = form.service === s;
                        return (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setForm({ ...form, service: active ? "" : s })}
                            className="px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
                            style={{
                              background: active ? "#ffffff" : "#09090b",
                              color: active ? "#09090b" : "#d4d4d8",
                              border: active ? "1px solid #ffffff" : "1px solid rgba(255,255,255,0.1)",
                              fontFamily: "Inter, sans-serif",
                            }}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project — goals, timeline, and key features..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white placeholder:text-zinc-500 bg-[#09090b] border border-white/10 focus:border-white/30 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-zinc-500 hidden sm:inline" style={{ fontFamily: "Inter, sans-serif" }}>
                      Typical response time: under 24 hours
                    </span>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg text-sm font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors disabled:opacity-50"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-zinc-400 border-t-zinc-950 rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Send Message</span>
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
