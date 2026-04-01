import { createTaskService, updateTaskService, deleteTaskService } from "../services/task.service";
import { isHttpError } from "../utils/http-error";
import { Request, Response } from "express";


export const createTask = async (req: Request, res: Response) => {
    const { title, description, status, priority } = req.body;
    const { projectId } = req.params;
    const userId = (req as any).userId;
    const parsedProjectId = Number(projectId);
    if (
        !Number.isInteger(parsedProjectId) ||
        parsedProjectId <= 0 ||
        typeof title !== "string" ||
        title.trim().length < 1 ||
        typeof status !== "string" ||
        typeof priority !== "string" ||
        (description !== undefined && typeof description !== "string")
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }
    try {
        const task = await createTaskService(
            title,
            description,
            status,
            priority,
            parsedProjectId,
            userId
        );
        return res.status(201).json({ message: "Task created successfully", task });
    } catch (error){
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const updateTask = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, description, status, priority } = req.body;
    const userId = (req as any).userId;
    const parsedTaskId = Number(id);
    if (
        !Number.isInteger(parsedTaskId) ||
        parsedTaskId <= 0 ||
        (title !== undefined && typeof title !== "string") ||
        (description !== undefined && typeof description !== "string") ||
        (status !== undefined && typeof status !== "string") ||
        (priority !== undefined && typeof priority !== "string")
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    try {
        const task = await updateTaskService(parsedTaskId, title, description, status, priority, userId);
        return res.status(200).json({ message: "Task updated successfully", task });
    } catch (error){
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const deleteTask = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).userId;
    const parsedTaskId = Number(id);
    if (!Number.isInteger(parsedTaskId) || parsedTaskId <= 0) {
        return res.status(400).json({ message: "Invalid task id" });
    }
    try {
        await deleteTaskService(parsedTaskId, userId);
        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error){
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}