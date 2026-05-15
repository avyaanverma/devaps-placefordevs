import ProjectModel from "../models/project.model.js";


// CREATE PROJECT
export const createProject = async (req, res) => {
    try {
        const {
            title,
            description,
            techStack,
            githubLink,
            liveLink,
            image,
        } = req.body;

        const project = await ProjectModel.create({
            title,
            description,
            techStack,
            githubLink,
            liveLink,
            image,
            owner: req.user._id,
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// GET ALL PROJECTS
export const getAllProjects = async (req, res) => {
    try {
        const projects = await ProjectModel.find()
            .populate("owner", "username email avatar")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            projects,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// GET SINGLE PROJECT
export const getSingleProject = async (req, res) => {
    try {
        const project = await ProjectModel.findById(req.params.id)
            .populate("owner", "username email avatar");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        res.status(200).json({
            success: true,
            project,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// UPDATE PROJECT
export const updateProject = async (req, res) => {
    try {
        const project = await ProjectModel.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        // CHECK OWNER
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const updatedProject = await ProjectModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            updatedProject,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// DELETE PROJECT
export const deleteProject = async (req, res) => {
    try {
        const project = await ProjectModel.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        // CHECK OWNER
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        await project.deleteOne();

        res.status(200).json({
            success: true,
            message: "Project deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};