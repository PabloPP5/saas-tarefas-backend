import { Request, Response } from "express";
import { UsersService } from "./users.service";

const usersService = new UsersService();

export class UsersController {
    async handleCreate(req: Request, res: Response) {
        const { name, email, password } = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({ error: "Name, email and password are required" });
        }

        try {
            const user = await usersService.create(name, email, password);
            return res.status(201).json(user);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}