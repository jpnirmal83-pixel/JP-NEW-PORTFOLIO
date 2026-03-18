import { Link } from "react-router-dom";

const sections = [
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certifications",
  "blog",
  "contact"
];

export default function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-sky-400/80 backdrop-blur-xl">
      <nav className="flex items-center justify-between section-padding py-3">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-primary-500 to-cyan-400 flex items-center justify-center text-xs font-semibold tracking-tight shadow-lg shadow-primary-500/40">
            JP
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-semibold text-white">Jayaprakash J</span>
            <span className="text-xs text-sky-100">Data & AI Professional</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 text-xs lg:text-sm text-sky-50">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => scrollTo(section)}
              className="uppercase tracking-[0.18em] hover:text-slate-50 transition-colors"
            >
              {section}
            </button>
          ))}
          <Link
            to="/admin"
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-primary-500 hover:text-white hover:border-primary-400 transition-colors"
          >
            Admin
          </Link>
        </div>
        <div className="md:hidden">
          <Link
            to="/admin"
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-primary-500 hover:text-white hover:border-primary-400 transition-colors"
          >
            Admin
          </Link>
        </div>
      </nav>
    </header>
  );
}

