import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { isHttpError } from "../utils/http-error";

const isValidEmail = (email: string): boolean => /\S+@\S+\.\S+/.test(email);

export const register = async (req: Request, res: Response) => {
    const { email, password, username } = req.body;
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        typeof username !== "string" ||
        !isValidEmail(email) ||
        password.length < 8 ||
        username.trim().length < 2
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    try {
        const user = await registerUser(email, password, username);
        const { password: _password, ...safeUser } = user;
        res.status(201).json({ message: "User created successfully", user: safeUser });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
} 

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !isValidEmail(email) ||
        password.length < 8
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    try {
        const token = await loginUser(email, password);
        res.status(200).json({ message: "Login successful", token });
    }
    catch (error) {
        if (isHttpError(error)) {
            return res.status(error.statusCode).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}