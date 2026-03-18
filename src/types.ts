export type ProjectCategory = "All" | "AI" | "Web" | "Data";

export interface Project {
  id: number;
  title: string;
  description: string;
  image_url?: string;
  github_url?: string;
  demo_url?: string;
  technologies: string[];
  category: Exclude<ProjectCategory, "All">;
  order_index: number;
  created_at?: string;
}

export interface MessagePayload {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

export interface Admin {
  id: number;
  username: string;
}

