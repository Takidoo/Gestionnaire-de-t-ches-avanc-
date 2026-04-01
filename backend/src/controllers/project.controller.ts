import { Request, Response } from "express";
import { createProjectService, getUserProjectsService, deleteProjectService, updateProjectService, getUserProjectService } from "../services/project.service";
import { isHttpError } from "../utils/http-error";

const toValidId = (value: unknown): number | null => {
    if (typeof value !== "string") {
        return null;
    }
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
};

export const createProject = async (req: Request, res: Response) => {
    const { name, description } = req.body;
    const userId = (req as any).userId;
    if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        (description !== undefined && typeof description !== "string")
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }
    try {
        const project = await createProjectService(name, description, userId);
        res.status(201).json({ message: "Project created successfully", project });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

export const getUserProjects = async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    try {
        const projects = await getUserProjectsService(userId);
        res.status(200).json({ projects });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

export const getUserProject = async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    const {id} = req.params;
    const projectId = toValidId(id);
    if (!projectId) {
        return res.status(400).json({ message: "Invalid project id" });
    }
    try {
        const project = await getUserProjectService(projectId, userId);
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }
        res.status(200).json({ project });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

export const deleteProject = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).userId;
    const projectId = toValidId(id);
    if (!projectId) {
        return res.status(400).json({ message: "Invalid project id" });
    }
    try {
        await deleteProjectService(projectId, userId);
        res.status(200).json({ message: "Project deleted successfully" });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

export const updateProject = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, description } = req.body;
    const userId = (req as any).userId;
    const projectId = toValidId(id);
    if (
        !projectId ||
        (name !== undefined && typeof name !== "string") ||
        (description !== undefined && typeof description !== "string")
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }
    try {
        const project = await updateProjectService(projectId, name, description, userId);
        res.status(200).json({ message: "Project updated successfully", project });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}