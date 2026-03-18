import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import {
  AboutSection,
  BlogSection,
  CertificationsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection
} from "../components/Sections";

export default function PortfolioPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <footer className="section-padding py-6 border-t border-white/5 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Jithesh Tharun · All rights reserved.</p>
        <p className="text-[11px]">
          Built with React, Tailwind, Flask, and MySQL. Optimized for recruiters.
        </p>
      </footer>
    </div>
  );
}

