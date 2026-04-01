import { createUser, getUserByEmail } from "../repos/auth.repo";
import { hashPassword, comparePassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";
import { HttpError } from "../utils/http-error";

export const registerUser = async (email: string, password: string, username: string) => {
    const user = await getUserByEmail(email);
    if (user) {
        throw new HttpError(409, "User already exists");
    }
    const hashedPassword = await hashPassword(password);
    return await createUser(email, hashedPassword, username);
}

export const loginUser = async (email: string, password: string) => {
    const user = await getUserByEmail(email);
    if (!user) {
        throw new HttpError(401, "Invalid credentials");
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        throw new HttpError(401, "Invalid credentials");
    }
    return generateToken(user.id);
}