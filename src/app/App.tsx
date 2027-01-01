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
import { APP_COLORS } from "../core/appColor";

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
    <div className="overflow-x-clip" style={{ minHeight: "100vh", backgroundColor: APP_COLORS.bgBase, position: "relative" }}>
      
      {/* Clean Matte Studio Dot Matrix (No Glow) */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none" 
        style={{
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          backgroundColor: APP_COLORS.bgBase
        }} 
      />

      {/* Fixed Navbar at Root Level */}
      <Navbar />

      {/* ── Page content ── */}
      <div className="relative">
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
