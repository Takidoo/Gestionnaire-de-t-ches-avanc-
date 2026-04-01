import { prisma } from "../libs/prisma";

export const createUser = async (email: string, password: string, username: string) => {
    return await prisma.user.create({
        data: {
            username,
            email,
            password,
        },
    });
}

export const getUserByEmail = async (email: string) => {
    return await prisma.user.findUnique({
        where: { email },
    });
}

export const getUserById = async (id: number) => {
    return await prisma.user.findUnique({
        where: { id },
    });
}