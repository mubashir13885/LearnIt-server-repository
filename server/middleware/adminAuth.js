const userModel = require("../model/userModel");

const adminAuth = async (req, res, next) => {
    try {
        // req.user was populated by authMiddleware
        const userId = req.user; 
        const user = await userModel.findById(userId);

        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Access Denied: Admin privileges required" });
        }

        next();
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = adminAuth;