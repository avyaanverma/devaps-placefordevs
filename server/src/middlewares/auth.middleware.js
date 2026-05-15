import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

const authMiddleware = async (req, res, next) => {
    try {
        let token = req.cookies.token;
        
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await UserModel.findById(decoded.id).select("-password");

        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Token failed",
        });
    }
};

export default authMiddleware;
