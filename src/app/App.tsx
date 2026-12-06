import { useState } from "react";
import { Routes, Route } from "react-router";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Stats } from "./components/Stats";
import { Portfolio } from "./components/Portfolio";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { Career } from "./components/Career";
import { Blog } from "./components/Blog";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProcessSection } from "./components/ProcessSection";
import { SingleBlog } from "./pages/SingleBlog";
import { SingleProject } from "./pages/SingleProject";
import { AllProjects } from "./pages/AllProjects";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsConditions } from "./pages/TermsConditions";
import { AllPositions } from "./pages/AllPositions";
import { SectionPage } from "./pages/SectionPage";
import { SingleService } from "./pages/SingleService";

const Home = () => (
  <>
    <Hero />
    <About />
    <Portfolio />
    <Services />
    <ProcessSection />
    <Stats />
    <Testimonials />
    <Career />
    <Blog />
    <Contact />
  </>
);

export default function App() {
  return (
    <div className="overflow-x-hidden" style={{ minHeight: "100vh", backgroundColor: "#02081a", position: "relative" }}>
      
      {/* Global Deep-Blue Atmospheric Mesh, Waves & Precision Dot Matrix */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none" 
        style={{
          backgroundImage: `
            radial-gradient(ellipse 65% 50% at 15% 12%, rgba(29, 78, 216, 0.28) 0%, transparent 65%),
            radial-gradient(ellipse 55% 45% at 88% 22%, rgba(14, 165, 233, 0.16) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 22% 85%, rgba(37, 99, 235, 0.20) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 85% 88%, rgba(56, 189, 248, 0.12) 0%, transparent 60%),
            radial-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 100% 100%, 28px 28px",
          backgroundColor: "#02081a"
        }} 
      />

      {/* Fixed Navbar at Root Level */}
      <Navbar />

      {/* ── Page content ── */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<SectionPage title="About Us"><About /></SectionPage>} />
          <Route path="/services" element={<SectionPage title="Services"><Services /></SectionPage>} />
          <Route path="/portfolio" element={<SectionPage title="Portfolio"><Portfolio /></SectionPage>} />
          <Route path="/career" element={<SectionPage title="Career"><Career /></SectionPage>} />
          <Route path="/blog" element={<SectionPage title="Blog"><Blog /></SectionPage>} />
          <Route path="/contact" element={<SectionPage title="Contact Us"><Contact /></SectionPage>} />
          
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/terms-of-service" element={<TermsConditions />} />
          <Route path="/blog/:id" element={<SingleBlog />} />
          <Route path="/project/:id" element={<SingleProject />} />
          <Route path="/open-positions" element={<AllPositions />} />
          <Route path="/service/:slug" element={<SingleService />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}
