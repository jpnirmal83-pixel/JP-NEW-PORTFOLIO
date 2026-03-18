import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE, createProject, deleteProject, fetchMessages, fetchProjects, logout, updateProject, uploadResume } from "../../api";
import type { Admin, Project } from "../../types";

interface Props {
  admin: Admin | null;
}

export default function AdminDashboard({ admin }: Props) {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<
    { id: number; name: string; email: string; mobile: string; message: string; created_at: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<Omit<Project, "id" | "created_at">>({
    title: "",
    description: "",
    image_url: "",
    github_url: "",
    demo_url: "",
    technologies: [],
    category: "Web",
    order_index: 0
  });
  const [resumeUploading, setResumeUploading] = useState(false);
  const [resumeUrl, setResumeUrl] = useState<string | null>(`${API_BASE}/api/resume`);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [p, m] = await Promise.all([fetchProjects("All"), fetchMessages()]);
        setProjects(p);
        setMessages(m);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const resetForm = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      image_url: "",
      github_url: "",
      demo_url: "",
      technologies: [],
      category: "Web",
      order_index: 0
    });
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "technologies") {
      setForm((prev) => ({ ...prev, technologies: value.split(",").map((t) => t.trim()).filter(Boolean) }));
    } else if (name === "order_index") {
      setForm((prev) => ({ ...prev, order_index: Number(value) || 0 }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        const updated = await updateProject(editing.id, form);
        setProjects((prev) => prev.map((p) => (p.id === editing.id ? updated : p)));
        setSuccessMessage("Project updated successfully.");
      } else {
        const created = await createProject(form);
        setProjects((prev) => [...prev, created]);
        setSuccessMessage("Project added successfully.");
      }
      resetForm();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      alert("Failed to save project. Check console and backend.");
    }
  };

  const onResetForm = () => {
    resetForm();
    setSuccessMessage(null);
  };

  const onEdit = (project: Project) => {
    setEditing(project);
    setForm({
      title: project.title,
      description: project.description,
      image_url: project.image_url || "",
      github_url: project.github_url || "",
      demo_url: project.demo_url || "",
      technologies: project.technologies,
      category: project.category,
      order_index: project.order_index
    });
  };

  const onDelete = async (id: number) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      alert("Failed to delete project.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  const onResumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setResumeUploading(true);
    try {
      const res = await uploadResume(file);
      setResumeUrl(res.url);
      alert("Resume uploaded successfully.");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      alert("Failed to upload resume. Please try again.");
    } finally {
      setResumeUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="flex items-center justify-between border-b border-white/5 px-6 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Admin Dashboard</span>
          <span className="text-xs text-slate-400">Manage projects & contact messages</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {admin && <span className="text-slate-300">Signed in as {admin.username}</span>}
          <button
            onClick={handleLogout}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-100 hover:bg-white/10"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="grid gap-6 p-4 md:p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <section className="space-y-4">
          <div className="glass-card p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-50">
                {editing ? "Edit Project" : "Add Project"}
              </h2>
              {editing && (
                <button
                  onClick={resetForm}
                  className="text-[11px] text-primary-200 hover:text-primary-100"
                >
                  New project
                </button>
              )}
            </div>
            {successMessage && (
              <p className="mb-2 text-[11px] text-emerald-300">{successMessage}</p>
            )}
            <form onSubmit={onSubmit} className="space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-slate-300">Title</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={onChange}
                    required
                    className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                  />
                </div>
                <div>
                  <label className="text-slate-300">Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={onChange}
                    className="mt-1 w-full rounded-md border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-slate-50"
                  >
                    <option value="AI">AI</option>
                    <option value="AI">AI</option>
                    <option value="Web">Web</option>
                    <option value="Data">Data</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-slate-300">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={onChange}
                  required
                  rows={3}
                  className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-slate-300">Image URL</label>
                  <input
                    name="image_url"
                    value={form.image_url}
                    onChange={onChange}
                    className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                  />
                </div>
                <div>
                  <label className="text-slate-300">GitHub URL</label>
                  <input
                    name="github_url"
                    value={form.github_url}
                    onChange={onChange}
                    className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-slate-300">Live Demo URL</label>
                  <input
                    name="demo_url"
                    value={form.demo_url}
                    onChange={onChange}
                    className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                  />
                </div>
                <div>
                  <label className="text-slate-300">Order Index</label>
                  <input
                    name="order_index"
                    type="number"
                    value={form.order_index}
                    onChange={onChange}
                    className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-300">Technologies (comma‑separated)</label>
                <input
                  name="technologies"
                  value={form.technologies.join(", ")}
                  onChange={onChange}
                  className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-50"
                />
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-primary-500 px-4 py-2 text-xs font-medium text-white hover:bg-primary-600"
                >
                  {editing ? "Save Changes" : "Add Project"}
                </button>
                <button
                  type="button"
                  onClick={onResetForm}
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-100 hover:bg-white/10"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          <div className="glass-card p-4 sm:p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-50">Resume</h2>
              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-primary-200 hover:text-primary-100 underline underline-offset-2"
                >
                  View current
                </a>
              )}
            </div>
            <p className="text-slate-400">
              Upload a PDF version of your latest resume. The &quot;Download Resume&quot; button on the home
              page will always point to the latest uploaded file.
            </p>
            <input
              type="file"
              accept="application/pdf"
              onChange={onResumeChange}
              disabled={resumeUploading}
              className="text-[11px] text-slate-200"
            />
            {resumeUploading && <p className="text-[11px] text-slate-400">Uploading...</p>}
          </div>

          <div className="glass-card p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-50">Existing Projects</h2>
              {loading && <span className="text-[11px] text-slate-400">Loading...</span>}
            </div>
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-start justify-between gap-3 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-50">{p.title}</p>
                    <p className="text-[11px] text-slate-400">
                      {p.category} · {p.technologies.join(", ")}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <button
                      onClick={() => onEdit(p)}
                      className="text-[11px] text-primary-200 hover:text-primary-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(p.id)}
                      className="text-[11px] text-rose-300 hover:text-rose-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {!loading && projects.length === 0 && (
                <p className="text-xs text-slate-400">No projects yet. Add your first project.</p>
              )}
            </div>
          </div>
        </section>

        <section className="glass-card p-4 sm:p-5">
          <h2 className="text-sm font-semibold text-slate-50 mb-3">Contact Messages</h2>
          <div className="max-h-[540px] overflow-y-auto space-y-3 pr-1 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-2 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-50">{m.name}</p>
                  <span className="text-[10px] text-slate-400">
                    {new Date(m.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {m.email} · {m.mobile}
                </p>
                <p className="mt-1 text-xs text-slate-300">{m.message}</p>
              </div>
            ))}
            {!loading && messages.length === 0 && (
              <p className="text-xs text-slate-400">No messages yet.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

