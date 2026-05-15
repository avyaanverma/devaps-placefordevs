import BlogModel from "../models/blog.model.js";


// CREATE BLOG
export const createBlog = async (req, res) => {
    try {
        const {
            title,
            content,
            coverImage,
            tags,
        } = req.body;

        const blog = await BlogModel.create({
            title,
            content,
            coverImage,
            tags,
            author: req.user._id,
        });

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            blog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// GET ALL BLOGS
export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await BlogModel.find()
            .populate("author", "username email avatar")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            blogs,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// GET SINGLE BLOG
export const getSingleBlog = async (req, res) => {
    try {
        const blog = await BlogModel.findById(req.params.id)
            .populate("author", "username email avatar");

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        res.status(200).json({
            success: true,
            blog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// UPDATE BLOG
export const updateBlog = async (req, res) => {
    try {
        const blog = await BlogModel.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        // CHECK OWNER
        if (blog.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const updatedBlog = await BlogModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            updatedBlog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// DELETE BLOG
export const deleteBlog = async (req, res) => {
    try {
        const blog = await BlogModel.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        // CHECK OWNER
        if (blog.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        await blog.deleteOne();

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};