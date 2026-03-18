import axios from "axios";
import type { Admin, MessagePayload, Project, ProjectCategory } from "./types";

export const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:5000";

const client = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: {
    "Content-Type": "application/json"
  }
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("jp_portfolio_token");
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function fetchProjects(category: ProjectCategory = "All"): Promise<Project[]> {
  const params: Record<string, string> = {};
  if (category && category !== "All") {
    params.category = category;
  }
  const res = await client.get<Project[]>("/projects", { params });
  return res.data;
}

export async function createProject(payload: Omit<Project, "id" | "created_at">) {
  const res = await client.post<Project>("/projects", payload);
  return res.data;
}

export async function updateProject(id: number, payload: Partial<Project>) {
  const res = await client.put<Project>(`/projects/${id}`, payload);
  return res.data;
}

export async function deleteProject(id: number) {
  await client.delete(`/projects/${id}`);
}

export async function submitMessage(payload: MessagePayload) {
  await client.post("/messages", payload);
}

export async function fetchMessages() {
  const res = await client.get("/messages");
  return res.data as {
    id: number;
    name: string;
    email: string;
    mobile: string;
    message: string;
    created_at: string;
  }[];
}

export async function uploadResume(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await client.post("/resume", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data as { url: string };
}

export async function login(username: string, password: string) {
  const res = await client.post<{ token: string; admin: Admin }>("/auth/login", {
    username,
    password
  });
  localStorage.setItem("jp_portfolio_token", res.data.token);
  localStorage.setItem("jp_portfolio_admin", JSON.stringify(res.data.admin));
  return res.data.admin;
}

export function logout() {
  localStorage.removeItem("jp_portfolio_token");
  localStorage.removeItem("jp_portfolio_admin");
}

export function getCurrentAdmin(): Admin | null {
  const raw = localStorage.getItem("jp_portfolio_admin");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Admin;
  } catch {
    return null;
  }
}

