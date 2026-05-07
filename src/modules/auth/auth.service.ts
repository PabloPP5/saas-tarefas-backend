import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export class AuthService {
    async authenticate(email: string, password: string) {
        const user = await prisma.user.findUnique({
            where: { email },
        });
        
        if (!user) {
            throw new Error("Invalid email or password");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }

        const secret = process.env.JWT_SECRET as string;
        if (!secret) {
            throw new Error("JWT secret not defined");
        }

        const token = jwt.sign (
            { id: user.id, email: user.email },
            secret,
            { expiresIn: "1h" }
        );

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email
        },
        token,
    };
    }
}