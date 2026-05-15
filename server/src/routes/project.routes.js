import express from "express";

import {
    createProject,
    getAllProjects,
    getSingleProject,
    updateProject,
    deleteProject,
} from "../controllers/project.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const projectRoutes = express.Router();


projectRoutes.post("/", authMiddleware, createProject);


projectRoutes.get("/", getAllProjects);


projectRoutes.get("/:id", getSingleProject);


projectRoutes.put("/:id", authMiddleware, updateProject);


projectRoutes.delete("/:id", authMiddleware, deleteProject);

export default projectRoutes;