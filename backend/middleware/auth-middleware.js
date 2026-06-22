import jwt from "jsonwebtoken";
import User from "../models/user.js";


const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const token = req.headers.authorization.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                menubar: "unauthorized",
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decode.userId);

        if (!user) {
            return res.status(401).json({ message: "unauthorized" });
        };
        req.user = user;
        next();
    } catch (error) {

        console.log("ERROR NAME:", error.name);

        if (error.name === "TokenExpiredError") {
            console.log("TOKEN EXPIRED");

            return res.status(401).json({
                message: "Token expired",
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                message: "Invalid token",
            });
        }

        console.log(error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}


export default authMiddleware;