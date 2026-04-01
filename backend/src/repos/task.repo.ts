import { prisma } from "../libs/prisma";

export const createTask = async (title: string, description: string | undefined, status: string, priority: string, projectId: number) => {
    return await prisma.task.create({
        data: {
            title,
            description,
            status,
            priority,
            projectId
        }
    });
}

export const deleteTask = async (id: number) => {
    return await prisma.task.delete({
        where: {id}
    })
}

export const updateTask = async (
    id: number,
    title?: string,
    description?: string,
    status?: string,
    priority?: string
) => {
    return await prisma.task.update({
        where: {id},
        data: {
            title,
            description,
            status,
            priority,
        }
    });
}

export const getUserTask = async (id: number, userId: number) => {
    return await prisma.task.findFirst({
        where: {
            id,
            project: {
                ownerId: userId,
            },
        },
    });
};