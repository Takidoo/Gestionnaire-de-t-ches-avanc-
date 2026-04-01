import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET.length < 12) {
    throw new Error("JWT_SECRET is missing or too short (min 32 chars)");
}

export const generateToken = (userId: number) => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "1h" });
}

export const verifyToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET);
}