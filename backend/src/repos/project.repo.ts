import { prisma } from "../libs/prisma";

export const createProject = (
  name: string,
  description: string,
  ownerId: number
) => {
  return prisma.project.create({
    data: {
      name,
      description,
      ownerId,
    },
  });
};

export const getUserProjects = (ownerId: number) => {
  return prisma.project.findMany({
    where: { ownerId },
    orderBy: { createdAt: "desc" },
    include: { _count: {select: {tasks: true}}},
  });
};

export const getUserProject = (id: number, userId: number) => {
  return prisma.project.findFirst({
    where: { id, ownerId: userId },
    include: { tasks: true },
  });
};

export const deleteProject = (id: number) => {
  return prisma.project.delete({
    where: { id },
  });
};

export const updateProject = (
  id: number,
  name: string,
  description: string
) => {
  return prisma.project.update({
    where: { id },
    data: { name, description },
  });
};