import { z } from 'zod';

export const createTaskSchema = z.object({
    title: z.string({ error: "Title is required" })
        .min(3, "Title must be at least 3 characters long")
        .trim(),
    description: z.string().optional(),
});

export const updateTaskSchema = z.object({
    title: z.string()
        .min(3, "Title must be at least 3 characters long")
        .trim()
        .optional(),
    description: z.string().optional(),
    status: z.enum(["Pending", "Completed"]).optional(),
});