import { FaArrowRight, FaDownload } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_BASE } from "../api";

const roles = ["AI Engineer", "Full-Stack Developer", "Data Professional"];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 50 : 110;

    const timeout = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting ? fullText.substring(0, prev.length - 1) : fullText.substring(0, prev.length + 1)
      );

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-hero-gradient section-padding pt-10 pb-20"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <div className="relative grid w-full gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <div className="space-y-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-200 shadow-sm">
            Available for remote & hybrid roles
          </p>
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-50">
              Turning complex data
              <br />
              into clear decisions.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-xl">
              Data‑oriented IT professional with 5+ years in banking, financial services, and large‑scale
              enterprise systems, now focused on Data Analytics, Data Engineering, and AI – combining SQL,
              Pro*C, Oracle PL/SQL, Python, and Power BI to deliver reliable insights and automation.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">FOCUS</p>
            <div className="flex items-center gap-2 text-primary-200 text-sm sm:text-base">
              <span className="font-medium">{displayText}</span>
              <span className="h-5 w-[1px] bg-primary-300 animate-pulse" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`${API_BASE}/api/resume`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-primary-500/40 hover:bg-primary-600 transition-colors"
            >
              <FaDownload className="h-4 w-4" />
              Download Resume
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 hover:bg-white/10 transition-colors"
            >
              <span>Contact Me</span>
              <FaArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollTo("projects")}
              className="text-sm text-slate-300 hover:text-slate-50 underline-offset-4 hover:underline"
            >
              View Projects
            </button>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              5+ years of experience in Pro*C, Oracle PL/SQL
            </div>
            <div>End‑to‑end: discovery → delivery → iteration</div>
          </div>
        </div>

        <div className="relative">
          <div className="glass-card relative mx-auto max-w-sm p-5 sm:p-7 bg-blue-500/80 text-slate-900 border border-slate-200 shadow-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 border border-slate-200">
              <div className="absolute inset-0 opacity-70">
                <div className="absolute inset-x-10 inset-y-10 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_55%),radial-gradient(circle_at_bottom,_rgba(56,189,248,0.15),transparent_55%)]" />
              </div>
              <div className="relative flex h-full flex-col justify-between p-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-700">Profile</p>
                  <h2 className="text-xl font-semibold text-slate-900">Jayaprakash J</h2>
                  <p className="text-sm text-slate-800">Data &amp; AI Professional</p>
                </div>
                <div className="space-y-3 text-xs text-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Location</span>
                    <span className="font-medium">India · Open to relocate</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Focus</span>
                    <span className="font-medium">Analytics · Data apps</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Stack</span>
                    <span className="font-medium">Python · SQL · Power BI</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-[11px] text-slate-800">
                  <span>Data · AI · BI</span>
                  <span className="rounded-full bg-slate-50 px-2 py-1 border border-slate-200 text-slate-800">
                    Open to opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

