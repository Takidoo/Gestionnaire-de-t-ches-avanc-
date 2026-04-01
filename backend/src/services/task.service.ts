import { getUserProject } from "../repos/project.repo";
import { createTask, updateTask, deleteTask, getUserTask } from "../repos/task.repo";
import { HttpError } from "../utils/http-error";

export const createTaskService = async (
    title: string,
    description: string | undefined,
    status: string,
    priority: string,
    projectId: number,
    userId: number
) => {
    const project = await getUserProject(projectId, userId);
    if (!project) {
        throw new HttpError(404, "Project not found");
    }
    return await createTask(title, description,status,priority,projectId);
}

export const updateTaskService = async (
    id: number,
    title: string | undefined,
    description: string | undefined,
    status: string | undefined,
    priority: string | undefined,
    userId: number
) => {
    const task = await getUserTask(id, userId);
    if (!task) {
        throw new HttpError(404, "Task not found");
    };
    return await updateTask(id, title, description,status,priority);
}

export const deleteTaskService = async (id: number, userId: number) => {
    const task = await getUserTask(id, userId);
    if (!task) {
        throw new HttpError(404, "Task not found");
    };
    return await deleteTask(id);
}