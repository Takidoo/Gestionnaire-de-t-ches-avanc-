import "dotenv/config";
import express, { json } from "express";
import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes"
import taskRoutes from "./routes/task.routes";

const app = express();

app.disable("x-powered-by");
app.use(json({ limit: "100kb" }));
app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
});

const ipWindow = new Map<string, { count: number; resetAt: number }>();
app.use((req, res, next) => {
    const key = req.ip ?? req.socket.remoteAddress ?? "unknown";
    const now = Date.now();
    const existing = ipWindow.get(key);
    if (!existing || existing.resetAt < now) {
        ipWindow.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
        return next();
    }
    if (existing.count >= 200) {
        return res.status(429).json({ message: "Too many requests" });
    }
    existing.count += 1;
    next();
});

app.use("/auth", authRoutes);
app.use("/me", projectRoutes);
app.use("/me", taskRoutes);

const port = Number(process.env.PORT) || 4545;
app.listen(port, () => {
    console.log("Server OK ♥");
})