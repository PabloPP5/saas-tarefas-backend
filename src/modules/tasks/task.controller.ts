import {Request, Response} from 'express';
import { TaskService } from './task.service';
import { AuthenticatedRequest, authMiddleware } from '../../shared/middlewares/auth.middleware';

const tasksService = new TaskService();

export class TaskController {
    async handleCreate(req: AuthenticatedRequest, res: Response): Promise<Response> {
        const { title, description } = req.body;
        const userId = req.userId;
        
        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }
        try {
            const task = await tasksService.create(title, description, userId);
            return res.status(201).json(task);
        } catch (error: any) {
            return res.status(500).json({ error: "Failed to create task" });
        }
    }

    async handleUpdate(req: AuthenticatedRequest, res: Response): Promise<Response> {
        const { title, description, status } = req.body;
        const id = req.params.id as string;
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        if (!id) {
            return res.status(400).json({ error: "Task ID is required" });
        }

        try {
            const updatedTask = await tasksService.update(id, title, description, userId, status);
            return res.status(200).json(updatedTask);
        } catch (error: any) {
            if (error.message === "Task not found or unauthorized") {
                return res.status(404).json({ error: "Task not found or unauthorized" });
            }
            return res.status(500).json({ error: "Failed to update task" });
        }
    }

    async handleDelete(req: AuthenticatedRequest, res: Response): Promise<Response> {
        const id = req.params.id as string;
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        if (!id) {
            return res.status(400).json({ error: "Task ID is required" });
        }

        try {
            const result = await tasksService.delete(id, userId);
            return res.status(200).json(result);
        } catch (error: any) {
            if (error.message === "Task not found or unauthorized") {
                return res.status(404).json({ error: "Task not found or unauthorized" });
            }
            return res.status(500).json({ error: "Failed to delete task" });
        }
    }

    async handleList(req: AuthenticatedRequest, res: Response): Promise<Response> {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        try {
            const tasks = await tasksService.findAll(userId);
            return res.status(200).json(tasks);
        } catch (error: any) {
            return res.status(500).json({ error: "Failed to fetch tasks" });
        }
    }
}