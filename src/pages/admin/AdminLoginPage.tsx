import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "Admin",
    password: ""
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate("/admin/dashboard");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  const onReset = () => {
    setForm({ username: "", password: "" });
    setError(null);
  };

  const goHome = () => navigate("/");

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="glass-card w-full max-w-md p-6 sm:p-8 border border-white/10">
        <h1 className="text-xl font-semibold text-slate-50 mb-2">Admin Panel</h1>
        <p className="text-xs text-slate-400 mb-6">
          Sign in to manage projects and view contact messages.
        </p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-300">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
            />
          </div>
          <div>
            <label className="text-xs text-slate-300">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
            />
          </div>
          {error && <p className="text-xs text-rose-300">{error}</p>}
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-primary-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-primary-500/40 hover:bg-primary-600 transition-colors disabled:cursor-not-allowed disabled:bg-primary-500/60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex flex-1 items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 hover:bg-white/10 transition-colors"
            >
              Reset
            </button>
          </div>
        </form>
        <button
          type="button"
          onClick={goHome}
          className="mt-4 w-full rounded-full border border-white/10 bg-transparent px-5 py-2 text-xs font-medium text-slate-300 hover:bg-white/5"
        >
          Back to home
        </button>
      </div>
    </div>
  );
}

