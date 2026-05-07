import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class TaskService {
    async create(title:string, description: string | undefined, userId: string) {
        const task = await prisma.task.create({
            data: {
                title,
                description,
                userId,
            },
        });
        return task;
    }

    async update(taskId: string, title: string | undefined, description: string | undefined, userId: string | undefined, status: "Pending" | "Completed") {
        const taskExists = await prisma.task.findFirst({
            where: { id: taskId, userId },
        });

        if (!taskExists) {
            throw new Error("Task not found");
        }

        const updatedtask = await prisma.task.update({
            where: { id: taskId },
            data: {
                title: title ?? undefined,
                description: description ?? undefined,
                status: status ?? undefined,
            },
        });

        return updatedtask;
    }

    async delete(taskId: string, userId: string) {
        const taskExists = await prisma.task.findFirst({
            where: { id: taskId, userId },
        });

        if (!taskExists) {
            throw new Error("Task not found");
        }

        await prisma.task.delete({
            where: { id: taskId },
        });

        return { message: "Task deleted successfully" };
    }

    async findAll(userId: string) {
        const tasks = await prisma.task.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
        });
        return tasks;
    }
}