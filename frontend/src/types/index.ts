export type TaskStatus = "todo" | "in_progress" | "done";

export interface User {
  id: number;
  email: string;
  username: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority?: "low" | "medium" | "high" | string;
  projectId: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string | null;
  tasks?: Task[];
  _count?: any;
  createdAt?: {tasks: number};
  updatedAt?: string;
}

export interface AuthResponse {
  token: string;
  message: string;
}
