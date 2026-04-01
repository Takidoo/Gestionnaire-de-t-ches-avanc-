import { Router } from "express";
import {
  createProject,
  deleteProject,
  getUserProject,
  getUserProjects,
  updateProject,
} from "../controllers/project.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);
router.get("/projects", getUserProjects);
router.get("/project/:id", getUserProject);
router.post("/project", createProject);
router.put("/project/:id", updateProject);
router.delete("/project/:id", deleteProject);

export default router;