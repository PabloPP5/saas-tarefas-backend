import 'express-async-errors';
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { usersRoutes } from './modules/users/user.routes';
import { authRoutes } from './modules/auth/auth.routes';
import { tasksRoutes } from './modules/tasks/task.routes';

const app: Application = express();
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/tasks', tasksRoutes);
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'SaaS rodando' });
});

import { errorHandler } from './shared/middlewares/error.middleware';
app.use(errorHandler);

export default app;