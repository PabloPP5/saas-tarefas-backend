import { Router } from "express";
import { TaskController } from "./task.controller";
import { authMiddleware } from "../../shared/middlewares/auth.middleware";
import { validate } from "../../shared/middlewares/validation.middleware";
import { createTaskSchema, updateTaskSchema } from "./task.schema";

const tasksRoutes = Router();
const tasksController = new TaskController();

tasksRoutes.use(authMiddleware);

tasksRoutes.post('/', validate(createTaskSchema), tasksController.handleCreate);
tasksRoutes.get('/', tasksController.handleList);
tasksRoutes.put('/:id', validate(updateTaskSchema), tasksController.handleUpdate);
tasksRoutes.delete('/:id', tasksController.handleDelete);

export { tasksRoutes };