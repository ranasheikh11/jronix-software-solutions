import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Pencil,
  Code2,
  FlaskConical,
  Rocket,
  HeartHandshake,
  Smartphone,
  Globe,
  Server,
  Pen,
  Upload,
  Brain,
  Layout,
  Zap,
  Code,
  MessageSquare,
  Star,
  Clock,
  Shield,
  ChevronDown,
  Layers,
  Users,
} from "lucide-react";
import apiClient from "../../api/client";
import { APP_COLORS } from "../../core/appColor";

export function toSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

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

interface ServiceDetail {
  tagline: string;
  longDescription: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  features: { icon: any; title: string; desc: string }[];
  process: { icon: any; step: string; title: string; desc: string }[];
  techStack: string[];
  whyUs: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const serviceDetails: Record<string, ServiceDetail> = {
  "flutter-app-development": {
    tagline: "One codebase. Two app stores. Native speed.",
    longDescription:
      "We design and engineer high-performance Flutter mobile apps that feel completely natural on both iOS and Android. From product scoping and UI prototyping to Play Store & App Store launch, we manage every detail so you can focus on growing your business.",
    timeline: "6 – 10 Weeks (MVP)",
    idealFor: "Startups, E-commerce, SaaS & Service Platforms",
    deliverables: [
      "iOS & Android production builds",
      "Full Git repository & source code ownership",
      "Firebase / REST / GraphQL backend integration",
      "Interactive Figma design & component specs",
      "App Store & Play Store submission support",
      "30-day post-launch warranty & bug fixes",
    ],
    features: [
      { icon: Smartphone, title: "True Cross-Platform", desc: "Build once and launch simultaneously on iOS and Android with consistent quality." },
      { icon: Zap, title: "Smooth 60fps UI", desc: "Compiled to native ARM code for fast startup, fluid transitions, and responsive gestures." },
      { icon: Shield, title: "Secure Architecture", desc: "Clean state management (Riverpod / BLoC), encrypted storage, and token-based auth." },
      { icon: Code2, title: "Maintainable Codebase", desc: "Modular folder structure, typed models, and clean documentation for future scaling." },
    ],
    process: [
      { icon: Lightbulb, step: "01", title: "Discovery & Scoping", desc: "We map out user roles, core features, API needs, and a clear milestone schedule." },
      { icon: Pencil, step: "02", title: "UI/UX Prototyping", desc: "Interactive Figma screens so you can click through every user flow before coding begins." },
      { icon: Code2, step: "03", title: "Agile Sprint Builds", desc: "Weekly builds delivered to your phone via TestFlight / Firebase App Distribution." },
      { icon: FlaskConical, step: "04", title: "Real-Device QA", desc: "Tested across multiple iOS and Android screen sizes, offline states, and edge cases." },
      { icon: Rocket, step: "05", title: "Store Launch", desc: "Release signing, store screenshots, privacy compliance, and live store publishing." },
      { icon: HeartHandshake, step: "06", title: "Ongoing Support", desc: "Post-launch crash monitoring, OS updates, and new feature iterations." },
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Supabase", "Riverpod / BLoC", "REST & GraphQL", "Stripe / SSLCommerz", "Figma"],
    whyUs: [
      { title: "20+ Apps Shipped", desc: "Proven experience delivering consumer, fintech, booking, and enterprise mobile apps." },
      { title: "Weekly Live Demos", desc: "You test real builds on your own device every week — zero guesswork." },
      { title: "100% Code Ownership", desc: "Everything is committed to your repository with clean, readable documentation." },
    ],
    faqs: [
      { q: "How long does it take to build a Flutter app?", a: "A focused MVP typically takes 6 to 10 weeks depending on feature complexity and third-party integrations. After our kickoff call, we provide a week-by-week milestone plan." },
      { q: "Will the app work smoothly on both iOS and Android?", a: "Yes. Flutter compiles directly to native machine code on both platforms, giving you 60fps performance and platform-appropriate navigation." },
      { q: "Do I own 100% of the source code?", a: "Yes. Once milestones are completed, you receive full ownership of the Git repository, design files, and store assets." },
      { q: "Can you integrate payments, maps, or push notifications?", a: "Absolutely. We regularly integrate Stripe, SSLCommerz, bKash, Google Maps, Firebase Cloud Messaging, and real-time WebSockets." },
      { q: "Can you fix or upgrade an existing Flutter app?", a: "Yes. We can audit your current codebase, upgrade Flutter/package versions, fix performance bottlenecks, and add new features." },
      { q: "What happens after the app goes live?", a: "Every project includes a 30-day post-launch warranty for bug fixes, plus optional monthly retainers for new features and OS updates." },
    ],
  },

  "wordpress-website-development": {
    tagline: "Fast custom websites. Effortless content control.",
    longDescription:
      "We build custom WordPress and WooCommerce websites engineered for speed, SEO, and long-term reliability. No bloated templates — your team gets a clean, easy-to-edit dashboard while visitors get a fast, modern experience.",
    timeline: "2 – 4 Weeks",
    idealFor: "Agencies, Corporate Brands, Blogs & WooCommerce Stores",
    deliverables: [
      "Custom responsive WordPress theme",
      "WooCommerce & payment gateway setup (if needed)",
      "Core Web Vitals & image optimization",
      "On-page SEO, schema markup & XML sitemaps",
      "Security hardening & automated cloud backups",
      "1-on-1 video walkthrough for your team",
    ],
    features: [
      { icon: Globe, title: "Custom Brand Design", desc: "Tailored layouts built around your brand identity — never generic cookie-cutter themes." },
      { icon: Zap, title: "95+ Speed Score", desc: "Clean code, asset caching, and CDN configuration for fast loading on mobile and desktop." },
      { icon: Shield, title: "Hardened Security", desc: "SSL, firewall rules, login protection, and scheduled off-site backups included." },
      { icon: Layout, title: "Easy Editing", desc: "Update text, images, blogs, and products anytime without touching code." },
    ],
    process: [
      { icon: Lightbulb, step: "01", title: "Goals & Sitemap", desc: "We structure your pages, navigation, and conversion goals for clarity." },
      { icon: Pencil, step: "02", title: "Visual Layout", desc: "Designing clean, high-converting page layouts tailored to your audience." },
      { icon: Code2, step: "03", title: "Custom Build", desc: "Developing lightweight blocks/themes, custom post types, and WooCommerce flows." },
      { icon: FlaskConical, step: "04", title: "Speed & Mobile QA", desc: "Cross-browser checks, mobile responsiveness, and Core Web Vitals tuning." },
      { icon: Rocket, step: "05", title: "SEO & Launch", desc: "DNS cutover, SSL verification, Google Search Console, and analytics setup." },
      { icon: HeartHandshake, step: "06", title: "Team Training", desc: "Recorded video guides and ongoing maintenance support whenever you need it." },
    ],
    techStack: ["WordPress", "PHP", "WooCommerce", "ACF Pro", "Gutenberg / Elementor", "MySQL", "Cloudflare", "Yoast / RankMath"],
    whyUs: [
      { title: "Zero Template Bloat", desc: "Lightweight architecture that loads fast and ranks higher on Google." },
      { title: "Conversion Focused", desc: "Clear CTAs, fast checkout flows, and mobile-first typography." },
      { title: "Full Admin Control", desc: "Your team can publish blogs, update prices, and manage orders effortlessly." },
    ],
    faqs: [
      { q: "Will I be able to edit text and images myself?", a: "Yes. We structure the WordPress dashboard cleanly and provide a custom video walkthrough so anyone on your team can edit content easily." },
      { q: "Can you migrate my old website without losing SEO rankings?", a: "Yes. We preserve URL structures, set up 301 redirects where needed, and migrate all meta tags and content safely." },
      { q: "Do you build WooCommerce e-commerce stores?", a: "Yes — including product variations, cart/checkout customization, Stripe/SSLCommerz/bKash integration, and order emails." },
      { q: "How fast will my WordPress site load?", a: "We optimize images, scripts, and caching to target 90–95+ Google PageSpeed scores on both mobile and desktop." },
      { q: "How do you keep WordPress secure from hacks?", a: "We remove unnecessary plugins, configure firewall/rate limiting, disable XML-RPC abuse, and set up automated daily backups." },
      { q: "Do you offer ongoing maintenance?", a: "Yes. We offer optional monthly care plans covering plugin updates, uptime monitoring, and quick content edits." },
    ],
  },

  "app-publishing": {
    tagline: "Your app, live on App Store & Google Play — without rejections.",
    longDescription:
      "Navigating Apple App Review and Google Play Console policies can stall your launch for weeks. We handle the complete publishing pipeline — build signing, store listing optimization (ASO), privacy compliance, and reviewer communication.",
    timeline: "48 – 72 Hours",
    idealFor: "Founders, Agencies & Teams Ready to Launch on iOS & Android",
    deliverables: [
      "Signed release builds (.ipa & .aab)",
      "Store-ready screenshots & feature graphics",
      "ASO-optimized title, subtitle & description",
      "Privacy policy & Data Safety form compliance",
      "Reviewer notes & rejection resolution",
      "Post-launch rollout monitoring",
    ],
    features: [
      { icon: Upload, title: "End-to-End Handling", desc: "From Xcode / Play Console setup to final production release rollout." },
      { icon: Star, title: "ASO Optimization", desc: "Keyword-rich descriptions and clean visual assets built to improve store discovery." },
      { icon: Shield, title: "Policy Compliance", desc: "Data safety disclosures, age ratings, permissions, and account-deletion rules handled." },
      { icon: Clock, title: "Fast 48h Turnaround", desc: "We prepare and submit your release builds quickly so you hit your launch date." },
    ],
    process: [
      { icon: Lightbulb, step: "01", title: "Pre-Review Audit", desc: "We inspect your app for common Apple & Google rejection triggers before submitting." },
      { icon: Pencil, step: "02", title: "Store Assets & ASO", desc: "Crafting store copy, keywords, and clean device screenshots." },
      { icon: Code2, step: "03", title: "Signing & Packaging", desc: "Managing provisioning profiles, keystores, and release bundles." },
      { icon: FlaskConical, step: "04", title: "Compliance Forms", desc: "Completing App Privacy, Data Safety, and content rating questionnaires accurately." },
      { icon: Rocket, step: "05", title: "Store Submission", desc: "Submitting builds and replying promptly to any App Review questions." },
      { icon: HeartHandshake, step: "06", title: "Live Monitoring", desc: "Verifying public store availability and staged rollout health." },
    ],
    techStack: ["App Store Connect", "Google Play Console", "Xcode", "Fastlane", "Firebase App Distribution", "ASO Tools"],
    whyUs: [
      { title: "100% Approval Track Record", desc: "We know Apple and Google review guidelines inside out." },
      { title: "Rejection Recovery", desc: "If your app was already rejected, we diagnose and resolve the exact cause." },
      { title: "Both Stores Together", desc: "Synchronized iOS and Android launches under your own developer accounts." },
    ],
    faqs: [
      { q: "My app was rejected by Apple or Google — can you fix it?", a: "Yes. Share the rejection notice with us and we'll identify the code, permission, or metadata issue, fix it, and resubmit with clear reviewer notes." },
      { q: "Do I need my own Apple & Google developer accounts?", a: "Yes, publishing under your own company accounts ensures you retain full ownership. We can guide you step-by-step through registration and verification." },
      { q: "How long does store review usually take?", a: "Apple App Review typically takes 1–3 days; Google Play takes anywhere from a few hours to 3 days (or 14 days for brand-new personal Play accounts requiring closed testing)." },
      { q: "Do you help with Google Play's 12-tester closed testing rule?", a: "Yes, we guide you through setting up closed testing tracks and preparing production access answers." },
      { q: "Can you also design the App Store screenshots?", a: "Yes — clean, high-converting device mockups with feature captions are included." },
    ],
  },

  "backend-api-development": {
    tagline: "Fast, secure, well-documented APIs built to scale.",
    longDescription:
      "We architect and build production-grade REST, GraphQL, and real-time WebSocket backends. Whether you're powering a mobile app, SaaS dashboard, or multi-tenant platform, we deliver clean database schemas, strong security, and complete API documentation.",
    timeline: "3 – 8 Weeks",
    idealFor: "Mobile Apps, SaaS Platforms, Marketplaces & Enterprise Portals",
    deliverables: [
      "Production REST / GraphQL / WebSocket API",
      "Indexed PostgreSQL or MongoDB database schema",
      "JWT / OAuth2 authentication & role-based access",
      "Swagger / OpenAPI & Postman collection",
      "Dockerized deployment & CI/CD pipeline",
      "Automated health checks & error logging",
    ],
    features: [
      { icon: Server, title: "Scalable Architecture", desc: "Clean service layers, Redis caching, and background job queues for peak traffic." },
      { icon: Shield, title: "Security First", desc: "Input validation, rate limiting, CORS, encrypted secrets, and OWASP best practices." },
      { icon: Code2, title: "Swagger / Postman Docs", desc: "Every endpoint is documented so frontend and mobile teams integrate effortlessly." },
      { icon: Zap, title: "99.9% Reliability", desc: "Built with graceful error handling, health probes, and automated restarts." },
    ],
    process: [
      { icon: Lightbulb, step: "01", title: "Schema & Contract", desc: "Designing database tables, relationships, and API request/response contracts." },
      { icon: Pencil, step: "02", title: "System Architecture", desc: "Planning auth flows, caching, file storage, and third-party webhooks." },
      { icon: Code2, step: "03", title: "Sprint Development", desc: "Building endpoints in modular sprints with staging deployments." },
      { icon: FlaskConical, step: "04", title: "Testing & Security", desc: "Integration tests, payload validation, and load/performance checks." },
      { icon: Rocket, step: "05", title: "Cloud Deployment", desc: "Deploying with Docker, environment isolation, and SSL." },
      { icon: HeartHandshake, step: "06", title: "Monitoring & Handover", desc: "Sharing Postman collections, logs, and runbooks with your team." },
    ],
    techStack: ["Node.js", "NestJS / Express", "Python / FastAPI", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS / Vercel"],
    whyUs: [
      { title: "Clean & Modular", desc: "Structured codebases that any senior engineer can understand on day one." },
      { title: "Frontend-Ready Docs", desc: "Interactive Swagger UI and Postman collections delivered with every sprint." },
      { title: "DevOps Included", desc: "We don't just write APIs — we deploy, secure, and monitor them." },
    ],
    faqs: [
      { q: "Can you build the backend for our existing mobile or web frontend?", a: "Yes. We align every endpoint and payload structure with your existing frontend screens and provide an integration guide." },
      { q: "Do you support real-time features like chat or live tracking?", a: "Yes. We implement Socket.IO, WebSockets, and push notification pipelines for live chat, order tracking, and real-time dashboards." },
      { q: "Which database do you recommend — PostgreSQL or MongoDB?", a: "We choose based on your data: PostgreSQL for relational/financial data and strict consistency; MongoDB for flexible schemas and rapid iteration." },
      { q: "How do you handle API security?", a: "We enforce schema validation, hashed passwords, short-lived JWTs, role-based guards, rate limiting, and parameterized queries." },
      { q: "Can you audit and refactor a slow legacy backend?", a: "Yes. We profile slow queries, add proper indexing and caching, and modernize endpoints without breaking existing clients." },
    ],
  },

  "ui-ux-design": {
    tagline: "Human-centered interfaces that feel effortless and convert.",
    longDescription:
      "Great software starts with clarity. We craft clean, intuitive interfaces and scalable Figma design systems backed by real user flows — bridging visual polish with developer-friendly implementation.",
    timeline: "2 – 5 Weeks",
    idealFor: "New Products, SaaS Redesigns & Mobile App Experiences",
    deliverables: [
      "Complete user flow & information architecture",
      "Interactive clickable Figma prototype",
      "High-fidelity desktop & mobile screens",
      "Reusable Figma component & token library",
      "Developer-ready specs & exported SVG/PNG assets",
      "Design QA review during development",
    ],
    features: [
      { icon: Pen, title: "Clarity First", desc: "User flows designed to reduce friction and guide users to key actions naturally." },
      { icon: Layout, title: "Design Systems", desc: "Consistent typography, spacing, color tokens, and reusable Figma components." },
      { icon: Smartphone, title: "Mobile & Web Ready", desc: "Responsive breakpoints designed cleanly for phones, tablets, and wide monitors." },
      { icon: Zap, title: "Clickable Prototypes", desc: "Test and validate the user journey interactively before writing a line of code." },
    ],
    process: [
      { icon: Lightbulb, step: "01", title: "Product Discovery", desc: "Understanding your users, business goals, and key conversion funnels." },
      { icon: Pencil, step: "02", title: "Wireframes & Flows", desc: "Mapping every screen, empty state, and user decision path." },
      { icon: Code2, step: "03", title: "Visual Craft", desc: "Applying clean typography, hierarchy, contrast, and brand personality." },
      { icon: FlaskConical, step: "04", title: "Interactive Prototype", desc: "Linking screens in Figma for stakeholder walkthroughs and feedback." },
      { icon: Rocket, step: "05", title: "Dev Handoff", desc: "Organized Figma layers, spacing tokens, and asset exports for engineers." },
      { icon: HeartHandshake, step: "06", title: "Design QA", desc: "Reviewing staging builds to ensure the live product matches the design." },
    ],
    techStack: ["Figma", "FigJam", "Design Tokens", "Lottie Animations", "Responsive Grids", "WCAG Accessibility"],
    whyUs: [
      { title: "Designed for Real Code", desc: "Our designers work alongside engineers — every layout is practical to build." },
      { title: "Zero Visual Clutter", desc: "Clean editorial spacing, crisp typography, and purposeful micro-interactions." },
      { title: "Complete Edge States", desc: "We design loading skeletons, empty states, and error states — not just happy paths." },
    ],
    faqs: [
      { q: "Do you design both mobile apps and web dashboards?", a: "Yes. We design iOS, Android, SaaS web apps, marketing landing pages, and admin portals." },
      { q: "What will I receive at the end of the design phase?", a: "Full access to organized Figma files, clickable prototypes, component libraries, and developer handoff specs." },
      { q: "How many revision rounds are included?", a: "We work iteratively at both the wireframe and visual stages, with structured feedback rounds so you're 100% confident before handoff." },
      { q: "Can you redesign our existing product without disrupting users?", a: "Yes. We audit current friction points and propose a phased UI refresh that improves usability and conversion." },
      { q: "Can your team also develop the designs?", a: "Yes! Because our designers and developers sit together, transitioning from Figma to production code is seamless." },
    ],
  },

  "ai-integration": {
    tagline: "Practical AI workflows that save time and delight users.",
    longDescription:
      "We integrate reliable AI capabilities directly into your apps and internal workflows — from custom knowledge-base chatbots (RAG) and smart document parsing to automated support and recommendation engines.",
    timeline: "2 – 6 Weeks",
    idealFor: "SaaS Products, Customer Support, EdTech & Operations Automation",
    deliverables: [
      "LLM / RAG pipeline wired to your product",
      "Vector database & document indexing setup",
      "Prompt engineering & structured JSON outputs",
      "Streaming chat UI or background automation API",
      "Rate limiting, cost guardrails & fallback routing",
      "Accuracy evaluation & monitoring dashboard",
    ],
    features: [
      { icon: Brain, title: "Right-Sized Models", desc: "OpenAI, Gemini, or Claude — selected for accuracy, speed, and token cost." },
      { icon: MessageSquare, title: "Context-Aware RAG", desc: "AI assistants grounded in your own docs, catalog, or database — zero hallucinations." },
      { icon: Zap, title: "Workflow Automation", desc: "Automate ticket triage, data extraction, summarization, and report generation." },
      { icon: Shield, title: "Cost & Safety Guardrails", desc: "Token budgets, caching, PII filtering, and fallback providers built in." },
    ],
    process: [
      { icon: Lightbulb, step: "01", title: "ROI & Use-Case Audit", desc: "Pinpointing where AI saves real hours or improves user retention." },
      { icon: Pencil, step: "02", title: "Data & Prompt Design", desc: "Structuring your knowledge base, chunking strategy, and system prompts." },
      { icon: Code2, step: "03", title: "Pipeline Integration", desc: "Building streaming APIs, vector search, and tool-calling workflows." },
      { icon: FlaskConical, step: "04", title: "Accuracy Testing", desc: "Benchmarking responses against real edge cases and latency targets." },
      { icon: Rocket, step: "05", title: "Production Rollout", desc: "Deploying with rate limits, logging, and fallback model routing." },
      { icon: HeartHandshake, step: "06", title: "Continuous Tuning", desc: "Refining prompts and retrieval quality based on live user feedback." },
    ],
    techStack: ["OpenAI API", "Google Gemini", "Anthropic Claude", "LangChain", "Vercel AI SDK", "Pinecone / pgvector", "Python", "FastAPI"],
    whyUs: [
      { title: "Practical Over Hype", desc: "We ship AI features that solve real user problems with measurable ROI." },
      { title: "Cost-Controlled", desc: "Smart caching and model routing keep your monthly API bills predictable." },
      { title: "Production Grade", desc: "Streaming responses, graceful fallbacks, and clean UI integration." },
    ],
    faqs: [
      { q: "Can AI answer questions using our own company documents or database?", a: "Yes. Using RAG (Retrieval-Augmented Generation), we connect your PDFs, help articles, or database records so the AI answers accurately from your data." },
      { q: "Will AI API costs get out of control?", a: "No. We implement response caching, token limits, and smart model selection (using fast, low-cost models for simple tasks) to keep costs predictable." },
      { q: "Can you add AI features to an existing app or website?", a: "Yes. We build a clean AI service layer that integrates smoothly with React, Next.js, Flutter, or WordPress." },
      { q: "How do you keep user data private?", a: "We use enterprise API endpoints that do not train on your data, sanitize sensitive fields, and enforce strict access controls." },
      { q: "How fast can we launch an AI feature?", a: "A focused AI assistant or document workflow typically ships in 2 to 4 weeks." },
    ],
  },
};

const defaultDetail: ServiceDetail = {
  tagline: "Thoughtful engineering. Reliable delivery.",
  longDescription:
    "Jronix Software Solutions designs and builds custom digital products tailored to your business goals. Our engineers and designers work closely with you from discovery to launch — with transparent milestones and clean code.",
  timeline: "4 – 8 Weeks",
  idealFor: "Growing Startups, Businesses & Digital Teams",
  deliverables: [
    "Clean, documented production codebase",
    "Responsive UI across mobile & desktop",
    "Testing, security checks & deployment",
    "Full source code & asset ownership",
    "Post-launch support & maintenance",
  ],
  features: [
    { icon: Zap, title: "Sprint-Based Speed", desc: "Weekly progress demos and fast iteration cycles without sacrificing quality." },
    { icon: Shield, title: "Production Quality", desc: "Code reviews, automated checks, and thorough QA before every release." },
    { icon: HeartHandshake, title: "Direct Communication", desc: "Work directly with the engineers and designers building your product." },
    { icon: Star, title: "Built to Scale", desc: "Clean architecture that grows smoothly as your users and features expand." },
  ],
  process: [
    { icon: Lightbulb, step: "01", title: "Discovery", desc: "Aligning on your goals, user needs, and technical scope." },
    { icon: Pencil, step: "02", title: "Design", desc: "Clean wireframes and high-fidelity interfaces." },
    { icon: Code2, step: "03", title: "Engineering", desc: "Iterative development with weekly staging previews." },
    { icon: FlaskConical, step: "04", title: "QA & Testing", desc: "Cross-device testing, speed checks, and security review." },
    { icon: Rocket, step: "05", title: "Launch", desc: "Smooth production deployment with zero-downtime setup." },
    { icon: HeartHandshake, step: "06", title: "Support", desc: "Post-launch monitoring, updates, and ongoing partnership." },
  ],
  techStack: ["React", "Next.js", "Flutter", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "AWS"],
  whyUs: [
    { title: "Senior-Led Execution", desc: "Experienced engineers and designers focused on clean, maintainable work." },
    { title: "Transparent Milestones", desc: "Clear timelines, fixed scopes, and regular updates every week." },
    { title: "Long-Term Partner", desc: "We stay with you after launch to help your product grow." },
  ],
  faqs: [
    { q: "How do we start a project with Jronix?", a: "Send us a quick message via the contact page and we'll schedule a free 30-minute discovery call to understand your goals." },
    { q: "How does pricing work?", a: "We offer both fixed-price milestone projects and flexible monthly retainers. You'll receive a clear breakdown before any work begins." },
    { q: "Will I own the source code and designs?", a: "Yes — 100% of the code, repositories, and design files belong to you." },
    { q: "Do you sign NDAs?", a: "Yes, we gladly sign mutual NDAs before reviewing confidential product details." },
    { q: "What support do you provide after launch?", a: "Every build includes post-launch bug-fix coverage, plus optional ongoing support plans." },
  ],
};

export function SingleService() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<any>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFaq(0);
    const defaultServices = [
      { title: "App Publishing", icon: "upload", tags: ["APP STORE", "PLAY STORE"], highlightText: "100% Approval Rate" },
      { title: "Flutter App Development", icon: "mobile", tags: ["IOS", "ANDROID"], highlightText: "Single Codebase" },
      { title: "WordPress Website Development", icon: "globe", tags: ["WEBSITE", "WORDPRESS"], highlightText: "Real-Time Sync" },
      { title: "UI/UX Design", icon: "pen", tags: ["FIGMA", "DESIGN"], highlightText: "Premium Quality" },
      { title: "Backend & API Development", icon: "server", tags: ["API", "SERVER"], highlightText: "99.9% Uptime" },
      { title: "AI Integration", icon: "brain", tags: ["AI", "ML"], highlightText: "Cutting Edge" },
    ];

    const loadService = async () => {
      try {
        const res = await apiClient.get("/services");
        const list = Array.isArray(res.data) ? res.data : [];
        const matched = list.find((s: any) => toSlug(s.title || "") === slug);
        if (matched) {
          setService(matched);
          return;
        }
      } catch {
        // Fallback to static service list
      }
      const found = defaultServices.find((s) => toSlug(s.title) === slug);
      setService(
        found || {
          title: slug?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
          icon: "code",
          tags: ["CUSTOM", "SOLUTIONS"],
        }
      );
    };

    loadService();
  }, [slug]);

  if (!service) return null;

  const detail = slug && serviceDetails[slug] ? serviceDetails[slug] : defaultDetail;
  const Icon = iconMap[service.icon?.toLowerCase()] || Code;

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "transparent" }}>
      {/* ── HERO SECTION ── */}
      <section className="relative py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors mb-8 px-4 py-2 rounded-full"
            style={{
              background: "rgba(20, 20, 24, 0.72)",
              border: `1px solid ${APP_COLORS.borderSubtle}`,
              fontFamily: "Inter, sans-serif",
            }}
          >
            <ArrowLeft size={15} />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Editorial Intro */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              {service.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full text-zinc-200"
                      style={{
                        background: "rgba(255, 255, 255, 0.14)",
                        border: `1px solid ${APP_COLORS.borderSubtle}`,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <h1
                className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.12] tracking-tight mb-4"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {service.title}
              </h1>

              <p
                className="text-lg sm:text-xl font-semibold mb-4"
                style={{
                  background: APP_COLORS.textGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {detail.tagline}
              </p>

              <p
                className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl mb-8"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {service.description || detail.longDescription}
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
                  style={{
                    background: APP_COLORS.primaryGradient,
                    boxShadow: `0 10px 28px ${APP_COLORS.primaryGlow}`,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  <span>Start This Project</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  style={{
                    background: "rgba(20, 20, 24, 0.78)",
                    border: `1px solid ${APP_COLORS.borderSubtle}`,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  <span>View Related Work</span>
                </Link>
              </div>
            </motion.div>

            {/* Right: At-a-Glance Service Snapshot Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div
                className="rounded-2xl p-6 sm:p-7"
                style={{
                  background: APP_COLORS.surfaceCard,
                  border: `1px solid ${APP_COLORS.borderSubtle}`,
                  boxShadow: "0 18px 45px rgba(9, 9, 11, 0.65)",
                }}
              >
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-pink-500/20">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: APP_COLORS.primaryGradient }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-300 font-semibold">Service Overview</p>
                    <p className="text-sm font-semibold text-white">What to expect with JRonix</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-5">
                  <div className="flex items-start gap-3">
                    <Clock size={16} className="text-zinc-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Estimated Timeline</p>
                      <p className="text-sm font-semibold text-white">{detail.timeline}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users size={16} className="text-pink-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Best Suited For</p>
                      <p className="text-sm font-semibold text-white">{detail.idealFor}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-pink-500/20">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {detail.deliverables.slice(0, 4).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="py-12 md:py-16 px-4 sm:px-6 border-t border-pink-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300 mb-2">
              Core Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
              Everything Included in This Service
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {detail.features.map((f, i) => {
              const FIcon = f.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl transition-colors duration-200 hover:border-zinc-400/50"
                  style={{
                    background: APP_COLORS.surfaceCard,
                    border: `1px solid ${APP_COLORS.borderSubtle}`,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: "rgba(255, 255, 255, 0.14)",
                      border: `1px solid ${APP_COLORS.borderSubtle}`,
                    }}
                  >
                    <FIcon size={18} className="text-zinc-300" />
                  </div>
                  <h3 className="font-semibold text-base text-white mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CLEAN STEP-BY-STEP DELIVERY PROCESS ── */}
      <section className="py-12 md:py-16 px-4 sm:px-6 border-t border-pink-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300 mb-2">
                How We Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                Step-by-Step Delivery Process
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              A clear, predictable workflow so you always know what is being built and when it ships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {detail.process.map((step, i) => {
              const SIcon = step.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl flex flex-col justify-between gap-4"
                  style={{
                    background: APP_COLORS.surfaceCard,
                    border: `1px solid ${APP_COLORS.borderSubtle}`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-md text-zinc-200"
                      style={{
                        background: "rgba(255, 255, 255, 0.14)",
                        border: `1px solid ${APP_COLORS.borderSubtle}`,
                      }}
                    >
                      Step {step.step}
                    </span>
                    <SIcon size={18} className="text-zinc-300" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DELIVERABLES & TECH STACK ── */}
      <section className="py-12 md:py-16 px-4 sm:px-6 border-t border-pink-500/20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Deliverables Checklist */}
          <div
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl"
            style={{
              background: APP_COLORS.surfaceCard,
              border: `1px solid ${APP_COLORS.borderSubtle}`,
            }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <Layers size={18} className="text-zinc-300" />
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                What You Receive at Handover
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {detail.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#09090b]/70 border border-pink-500/20"
                >
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
            style={{
              background: APP_COLORS.surfaceCard,
              border: `1px solid ${APP_COLORS.borderSubtle}`,
            }}
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300 mb-2">
                Technology
              </p>
              <h2 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
                Tools &amp; Stack We Use
              </h2>
              <p className="text-sm text-slate-300 mb-5">
                Battle-tested tools chosen for speed, maintainability, and long-term support.
              </p>
              <div className="flex flex-wrap gap-2">
                {detail.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-100"
                    style={{
                      background: "rgba(255, 255, 255, 0.14)",
                      border: `1px solid ${APP_COLORS.borderSubtle}`,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY JRONIX ── */}
      <section className="py-12 md:py-16 px-4 sm:px-6 border-t border-pink-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300 mb-2">
              Why Partner With Us
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
              Why Clients Choose JRonix
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {detail.whyUs.map((item, i) => (
              <div
                key={i}
                className="flex gap-4 p-6 rounded-2xl"
                style={{
                  background: APP_COLORS.surfaceCard,
                  border: `1px solid ${APP_COLORS.borderSubtle}`,
                }}
              >
                <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-zinc-300" />
                <div>
                  <h3 className="font-semibold text-base text-white mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE ACCORDION FAQS ── */}
      <section className="py-12 md:py-16 px-4 sm:px-6 border-t border-pink-500/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300 mb-2">
              Got Questions?
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Clear answers about timeline, pricing, ownership, and post-launch support.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {detail.faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden transition-colors"
                  style={{
                    background: APP_COLORS.surfaceCard,
                    border: `1px solid ${isOpen ? "rgba(255, 255, 255, 0.14)" : APP_COLORS.borderSubtle}`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-semibold text-sm sm:text-base text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-zinc-300 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-300 border-t border-white/5 pt-3.5" style={{ fontFamily: "Inter, sans-serif" }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CLEAN BOTTOM CTA ── */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div
          className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 text-center"
          style={{
            background: APP_COLORS.surfaceCard,
            border: `1px solid ${APP_COLORS.borderSubtle}`,
            boxShadow: "0 20px 55px rgba(9, 9, 11, 0.7)",
          }}
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: APP_COLORS.primaryGradient }}
          >
            <Icon size={22} className="text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
            Ready to start your {service.title}?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-7" style={{ fontFamily: "Inter, sans-serif" }}>
            Share your project goals with us. We&apos;ll reply within 24 hours with a clear scope, timeline, and estimate.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
            style={{
              background: APP_COLORS.primaryGradient,
              boxShadow: `0 10px 28px ${APP_COLORS.primaryGlow}`,
              fontFamily: "Inter, sans-serif",
            }}
          >
            <span>Get a Free Quote</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
