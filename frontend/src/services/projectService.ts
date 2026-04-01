import { api } from "./api";
import type { Project, Task, TaskStatus } from "../types";

export const projectService = {
  async getProjects(): Promise<Project[]> {
    const { data } = await api.get<{ projects: Project[] }>("/me/projects");
    return data.projects;
  },

  async getProject(projectId: number): Promise<Project> {
    const { data } = await api.get<{ project: Project }>(`/me/project/${projectId}`);
    return data.project;
  },

  async createProject(payload: { name: string; description?: string }): Promise<Project> {
    const { data } = await api.post<{ project: Project }>("/me/project", payload);
    return data.project;
  },

  async updateProject(projectId: number, payload: { name?: string; description?: string }): Promise<Project> {
    const { data } = await api.put<{ project: Project }>(`/me/project/${projectId}`, payload);
    return data.project;
  },

  async deleteProject(projectId: number): Promise<void> {
    await api.delete(`/me/project/${projectId}`);
  },

  async createTask(
    projectId: number,
    payload: { title: string; description?: string; status?: TaskStatus; priority?: string },
  ): Promise<Task> {
    const { data } = await api.post<{ task: Task }>(`/me/project/${projectId}/task`, {
      ...payload,
      status: payload.status ?? "todo",
      priority: payload.priority ?? "medium",
    });
    return data.task;
  },

  async updateTask(
    taskId: number,
    payload: { title?: string; description?: string; status?: TaskStatus; priority?: string },
  ): Promise<Task> {
    const { data } = await api.put<{ task: Task }>(`/me/task/${taskId}`, payload);
    return data.task;
  },

  async deleteTask(taskId: number): Promise<void> {
    await api.delete(`/me/task/${taskId}`);
  },
};
