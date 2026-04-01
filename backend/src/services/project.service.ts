import { createProject, getUserProjects, deleteProject, updateProject, getUserProject } from "../repos/project.repo";
import { HttpError } from "../utils/http-error";

export const createProjectService = async (name: string, description: string, ownerId: number) => {
    return await createProject(name, description, ownerId);
};

export const getUserProjectsService = async (ownerId: number) => {
    return await getUserProjects(ownerId);
};

export const getUserProjectService = async (id: number, ownerId: number) => {
    return await getUserProject(id,ownerId);
}

export const deleteProjectService = async (id: number, userId: number) => {
    const project = await getUserProject(id, userId);
    if (!project) {
        throw new HttpError(404, "Project not found");
    };
    return await deleteProject(id);
};

export const updateProjectService = async (id: number, name: string, description: string, userId: number) => {
    const project = await getUserProject(id, userId);
    if (!project) {
        throw new HttpError(404, "Project not found");
    };
    return await updateProject(id, name, description);
};