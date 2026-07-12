import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        let token;
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }

        if (!token && req.session?.token) {
            token = req.session.token;
        }

        if (!token) {
            return res.status(401).json({ message: "Not authorized, please login" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "car-rent-dev-secret");
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ message: "Not authorized, token failed" });
    }
};

export const ownerOnly = (req, res, next) => {
    if (req.user?.role !== "owner") {
        return res.status(403).json({ message: "Owner access required" });
    }

    next();
};
