import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    console.error("Error:", err);
    if (err.message === "Task not found") {
        return res.status(404).json({ error: err.message });
    }
    return res.status(500).json({ error: "Internal server error" });
}