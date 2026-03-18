import { FaChartBar, FaCode, FaDatabase, FaDocker, FaGithub, FaHtml5, FaLinkedin, FaReact } from "react-icons/fa6";
import { SiPython } from "react-icons/si";
import type { ProjectCategory } from "../types";
import type { Project } from "../types";
import { useEffect, useMemo, useState } from "react";
import { fetchProjects } from "../api";

const skills = {
  programming: [
    { name: "Python (Pandas, NumPy, Matplotlib, Seaborn)", level: 90 },
    { name: "SQL / Oracle PL/SQL / Pro*C", level: 88 },
    { name: "Data Cleaning, Transformation & EDA", level: 88 }
  ],
  ai: [
    { name: "Machine Learning (Regression, Classification, Clustering)", level: 80 },
    { name: "Deep Learning (NN, CNN basics)", level: 70 },
    { name: "Model Evaluation & Feature Engineering", level: 78 }
  ],
  tools: [
    { name: "Power BI (Dashboards, DAX basics)", level: 80 },
    { name: "Excel (Pivot, VLOOKUP, MIS)", level: 85 },
    { name: "UNIX, Git & Version Control", level: 70 }
  ],
  web: [
    { name: "SQL Developer, TOAD, Supabase", level: 80 },
    { name: "Oracle 9i / 10g / 11g, MySQL", level: 85 },
    { name: "Reporting & Automation Scripts", level: 75 }
  ]
};

const experienceItems = [
  {
    role: "Test Analyst",
    company: "NSEIT Ltd, Chennai",
    duration: "Nov 2019 – Oct 2022",
    achievements: [
      "Validated large datasets from online recruitment portals ensuring accuracy and consistency.",
      "Performed functional testing, backend SQL checks, and end‑to‑end data validation.",
      "Prepared MIS and analytical reports in Excel for management decisions."
    ],
    tech: "SQL, Excel, MIS Reporting, Mantis, Recruitment Analytics"
  },
  {
    role: "Test Administrator",
    company: "BSE Institute Ltd, Chennai",
    duration: "Sep 2018 – Sep 2019",
    achievements: [
      "Managed examination data, reports, and compliance for IBBI, NISM, GFMP certifications.",
      "Ensured data integrity and timely reporting throughout exam lifecycles."
    ],
    tech: "Data Management, Reporting, Operations"
  },
  {
    role: "Chief Proctor",
    company: "NSEIT Ltd, Chennai",
    duration: "Apr 2017 – Aug 2018",
    achievements: [
      "Oversaw online exam execution and operational data for national‑level exams.",
      "Prepared daily operational and analytical reports; supported IT audits and compliance."
    ],
    tech: "Operations, Reporting, Audit Support"
  },
  {
    role: "Software Engineer / Associate Consultant",
    company: "Polaris Software Lab Ltd (for Citibank)",
    duration: "Aug 2006 – Oct 2011",
    achievements: [
      "Developed and optimized Oracle PL/SQL and Pro*C programs for Mutual Funds, Mortgages, and Credit Cards.",
      "Handled production support, UAT, and performance tuning for high‑volume transactional systems."
    ],
    tech: "Oracle PL/SQL, Pro*C, Performance Tuning, Production Support"
  }
];

const educationItems = [
  {
    degree: "Master Program in Data Science & AI",
    college: "FITA Academy",
    year: "2026",
    subjects: "Python, Machine Learning, Deep Learning, Data Engineering, Power BI"
  },
  {
    degree: "Professional Certification in Cyber Forensics, Cyber Security & Cyber Law",
    college: "IFS, Pune",
    year: "2025",
    subjects: "Cyber forensics, security, and cyber law fundamentals"
  },
  {
    degree: "GFMP – Global Financial Market Professional",
    college: "BSE Institute",
    year: "2016",
    subjects: "Capital markets, derivatives, risk and compliance"
  },
  {
    degree: "B.Sc. Chemistry",
    college: "University of Madras",
    year: "2005",
    subjects: "Chemistry with strong analytical and quantitative foundation"
  }
];

const certifications = [
  {
    title: "Master Program in Data Science & AI",
    provider: "FITA Academy",
    focus: "End‑to‑end data science, machine learning, deep learning, and data engineering projects."
  },
  {
    title: "Cyber Forensics, Cyber Security & Cyber Law",
    provider: "IFS, Pune",
    focus: "Security, forensics, and legal aspects of digital systems."
  },
  {
    title: "Global Financial Market Professional (GFMP)",
    provider: "BSE Institute",
    focus: "Financial markets, products, and risk management."
  },
  {
    title: "GNIIT – Software Engineering",
    provider: "NIIT",
    focus: "Foundational software engineering, programming, and databases."
  }
];

const blogPosts = [
  {
    title: "Designing AI‑First Products that Ship",
    date: "Feb 2026",
    summary: "How to scope, prototype, and deliver AI features that provide real user value.",
    tag: "AI & Product"
  },
  {
    title: "From Notebook to Production: A Data Engineer’s Checklist",
    date: "Jan 2026",
    summary:
      "A practical guide on turning experiments into maintainable, observable data & ML services.",
    tag: "Data & MLOps"
  },
  {
    title: "Crafting Recruiter‑Friendly Tech Portfolios",
    date: "Dec 2025",
    summary:
      "What hiring managers actually look for in modern developer and AI engineer portfolios.",
    tag: "Career"
  }
];

const filters: ProjectCategory[] = ["All", "AI", "Web", "Data"];

export function AboutSection() {
  return (
    <section id="about" className="section-padding py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            About Me
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            I am a data‑oriented IT professional with 5+ years of experience across banking,
            financial services, and large‑scale government examination systems. My background spans
            Pro*C, SQL, Oracle PL/SQL, and enterprise production support, and I&apos;m now focused
            on Data Analytics, Data Engineering, and AI.
          </p>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Through structured training and real projects I work with{" "}
            <span className="text-primary-300 font-medium">
              Python, Power BI, Machine Learning, and Deep Learning
            </span>{" "}
            to clean, transform, and analyze data, build dashboards, and prototype ML solutions. I
            enjoy connecting business questions to reliable data pipelines, automations, and clear
            reporting.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
            <div className="glass-card p-4">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">Experience</p>
              <p className="mt-2 text-lg font-semibold text-slate-50">5+ years</p>
              <p className="mt-1 text-xs text-slate-400">
                Data validation, reporting, enterprise systems
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">Focus</p>
              <p className="mt-2 text-lg font-semibold text-slate-50">Data & AI</p>
              <p className="mt-1 text-xs text-slate-400">
                Analytics, engineering, reporting & dashboards
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">Domains</p>
              <p className="mt-2 text-lg font-semibold text-slate-50">Banking & Government</p>
              <p className="mt-1 text-xs text-slate-400">
                Credit cards, mortgages, mutual funds, recruitment systems
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="glass-card p-5">
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">Core Stack</p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <span className="rounded-full bg-primary-500/20 border border-primary-500/40 px-3 py-1 text-primary-100">
                Python · Pandas · NumPy · Scikit‑learn
              </span>
              <span className="rounded-full bg-cyan-500/10 border border-cyan-400/40 px-3 py-1 text-cyan-100">
                Power BI · Excel (MIS)
              </span>
              <span className="rounded-full bg-emerald-500/10 border border-emerald-400/40 px-3 py-1 text-emerald-100">
                SQL · Oracle PL/SQL · Pro*C
              </span>
              <span className="rounded-full bg-fuchsia-500/10 border border-fuchsia-400/40 px-3 py-1 text-fuchsia-100">
                Machine Learning · Deep Learning basics
              </span>
            </div>
          </div>
          <div className="glass-card p-5">
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">What I&apos;m looking for</p>
            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              Opportunities as a <span className="text-primary-300">Data Analyst, Data Engineer, or
              AI professional</span> where I can bring together my experience in enterprise systems,
              SQL, and reporting with modern Python‑based analytics and machine learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const renderSkillRow = (name: string, level: number) => (
    <div key={name}>
      <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
        <span>{name}</span>
        <span className="text-slate-400">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-800/80 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-cyan-400"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" className="section-padding py-16 lg:py-20">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Skills & Tooling
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            A balanced mix of <span className="text-primary-300">programming, data, and product</span>{" "}
            skills – comfortable owning both the backend logic and the frontend experience.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4 text-slate-300 text-xs">
            <div className="glass-card p-4 flex flex-col items-center gap-2">
              <SiPython className="h-5 w-5 text-primary-300" />
              <span>Python</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center gap-2">
              <FaReact className="h-5 w-5 text-cyan-300" />
              <span>React</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center gap-2">
              <FaDatabase className="h-5 w-5 text-emerald-300" />
              <span>SQL / Data</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center gap-2">
              <FaChartBar className="h-5 w-5 text-yellow-300" />
              <span>Power BI</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center gap-2">
              <FaDocker className="h-5 w-5 text-sky-300" />
              <span>Docker</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center gap-2">
              <FaCode className="h-5 w-5 text-blue-300" />
              <span>VS Code</span>
            </div>
          </div>
        </div>
        <div className="grid gap-5 w-full lg:max-w-3xl">
          <div className="glass-card p-5">
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-4">Programming</p>
            <div className="space-y-3">
              {skills.programming.map((s) => renderSkillRow(s.name, s.level))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="glass-card p-5">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-4">Data & AI</p>
              <div className="space-y-3">
                {skills.ai.map((s) => renderSkillRow(s.name, s.level))}
              </div>
            </div>
            <div className="glass-card p-5">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-4">Tools</p>
              <div className="space-y-3">
                {skills.tools.map((s) => renderSkillRow(s.name, s.level))}
              </div>
            </div>
          </div>
          <div className="glass-card p-5">
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-4">
              Web Development
            </p>
            <div className="space-y-3">
              {skills.web.map((s) => renderSkillRow(s.name, s.level))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchProjects(activeFilter);
        setProjects(data);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error("Failed to fetch projects", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [activeFilter]);

  const grouped = useMemo(
    () => ({
      list: projects
    }),
    [projects]
  );

  return (
    <section id="projects" className="section-padding py-16 lg:py-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Selected Projects
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-300">
            A curated selection of work across{" "}
            <span className="text-primary-300">AI, web, and data</span> – showcasing end‑to‑end
            product thinking, clean architecture, and thoughtful interfaces.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-3 py-1.5 transition-colors ${
                activeFilter === filter
                  ? "border-primary-500 bg-primary-500 text-white"
                  : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {loading && (
          <div className="col-span-full text-sm text-slate-400">Loading projects...</div>
        )}
        {!loading && grouped.list.length === 0 && (
          <div className="col-span-full text-sm text-slate-400">
            No projects found yet. Add them via the admin panel.
          </div>
        )}
        {grouped.list.map((project) => (
          <article
            key={project.id}
            className="glass-card group flex flex-col overflow-hidden border border-white/10 bg-gradient-to-b from-white/5 to-white/0 hover:border-primary-500/60 hover:shadow-glass transition-all duration-300"
          >
            <div className="relative h-44 overflow-hidden bg-slate-900">
              {project.image_url ? (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                  Preview image
                </div>
              )}
              <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[11px] text-slate-100 border border-white/15">
                {project.category}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div>
                <h3 className="text-base font-semibold text-slate-50 group-hover:text-primary-200 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 border border-white/10 px-2 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between pt-2 text-xs">
                <div className="flex gap-2">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-slate-50"
                    >
                      <FaGithub className="h-3 w-3" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary-300 hover:text-primary-100"
                    >
                      <FaHtml5 className="h-3 w-3" />
                      <span>Live demo</span>
                    </a>
                  )}
                </div>
                <span className="text-[11px] text-slate-500">
                  {project.created_at && new Date(project.created_at).getFullYear()}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding py-16 lg:py-20">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
        Experience
      </h2>
      <div className="mt-8 space-y-6 border-l border-slate-800/70 pl-5">
        {experienceItems.map((item, idx) => (
          <div key={item.role} className="relative pl-3">
            <div className="absolute -left-[11px] top-1.5 h-2.5 w-2.5 rounded-full border border-primary-300 bg-slate-900" />
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">
              {item.duration}
            </p>
            <h3 className="mt-1 text-base font-semibold text-slate-50">{item.role}</h3>
            <p className="text-sm text-primary-200">{item.company}</p>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
              {item.achievements.map((ach) => (
                <li key={ach} className="flex gap-2">
                  <span className="mt-1 h-1 w-1 rounded-full bg-primary-300" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-400">Tech: {item.tech}</p>
            {idx !== experienceItems.length - 1 && (
              <div className="absolute left-[-1px] top-8 h-full w-px bg-slate-800/60" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="section-padding py-16 lg:py-20">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
        Education
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {educationItems.map((item) => (
          <div key={item.degree} className="glass-card p-5">
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-1">
              {item.year}
            </p>
            <h3 className="text-base font-semibold text-slate-50">{item.degree}</h3>
            <p className="text-sm text-primary-200 mt-1">{item.college}</p>
            <p className="mt-3 text-xs text-slate-300">{item.subjects}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-padding py-16 lg:py-20">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
        Certifications
      </h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert) => (
          <div key={cert.title} className="glass-card p-5 flex flex-col gap-2">
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">Credential</p>
            <h3 className="text-sm font-semibold text-slate-50">{cert.title}</h3>
            <p className="text-xs text-primary-200">{cert.provider}</p>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed">{cert.focus}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BlogSection() {
  return (
    <section id="blog" className="section-padding py-16 lg:py-20">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Writing & Insights
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-300">
            Short articles on AI, data, and engineering – focused on lessons learned from building
            real systems instead of toy examples.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          These are representative topics. You can link actual blog posts later.
        </p>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.title} className="glass-card p-5 flex flex-col gap-2">
            <p className="text-[11px] text-slate-400 uppercase tracking-[0.18em]">
              {post.date} · {post.tag}
            </p>
            <h3 className="text-sm font-semibold text-slate-50">{post.title}</h3>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed">{post.summary}</p>
            <p className="mt-auto pt-3 text-xs text-primary-200">
              Link to article / Medium / personal blog →
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const { submitMessage } = await import("../api");
      await submitMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", mobile: "", message: "" });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-padding py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            Let&apos;s build something
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-300">
            Whether you&apos;re hiring for a full‑time role or looking for help with a project, I&apos;d
            love to hear more about what you&apos;re building.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <p>
              <span className="text-slate-400">Email:</span>{" "}
              <a
                href="mailto:jpnirmal83@gmail.com"
                className="text-primary-200 hover:text-primary-100"
              >
                jpnirmal83@gmail.com
              </a>
            </p>
            <p>
              <span className="text-slate-400">Mobile:</span> 94457 89222 · 95008 26222
            </p>
            <p>
              <span className="text-slate-400">Location:</span> Chennai, India
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-slate-300 text-sm">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary-200"
            >
              <FaLinkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="https://github.com/jpnirmal83-pixel"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary-200"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
        <form
          onSubmit={onSubmit}
          className="glass-card p-6 sm:p-7 space-y-4 border border-white/10"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs text-slate-300">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                required
                className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-300">Mobile No</label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
              placeholder="+91 ..."
            />
          </div>
          <div>
            <label className="text-xs text-slate-300">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              required
              rows={4}
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
              placeholder="Tell me about the role, project, or idea..."
            />
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-primary-500/40 hover:bg-primary-600 transition-colors disabled:cursor-not-allowed disabled:bg-primary-500/60"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
          {status === "success" && (
            <p className="text-xs text-emerald-300 mt-1">
              Message sent successfully. I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-xs text-rose-300 mt-1">
              Something went wrong. Please try again in a moment.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

