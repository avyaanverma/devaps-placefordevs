import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import {
    createBlog,
    getAllBlogs,
    getSingleBlog,
    updateBlog,
    deleteBlog,
} from "../controllers/blog.controller.js";

const blogRoutes = express.Router();


blogRoutes.post("/", authMiddleware, createBlog);


blogRoutes.get("/", getAllBlogs);


blogRoutes.get("/:id", getSingleBlog);


blogRoutes.put("/:id", authMiddleware, updateBlog);


blogRoutes.delete("/:id", authMiddleware, deleteBlog);

export default blogRoutes;