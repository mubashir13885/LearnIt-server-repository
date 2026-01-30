const jwt = require('jsonwebtoken');
const userModel = require('../model/userModel');



module.exports = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const authToken = authHeader && authHeader.split(" ")[1];

        // USE .status(401) so the frontend knows it failed
        if (!authToken) {
            return res.status(401).json({ status: false, message: "no auth token" });
        }

        const decoded = jwt.verify(authToken, process.env.JWT_SECRET);
        
        // Ensure your JWT payload used "id" during sign-in
        const user = await userModel.findById(decoded.id); 
        
        if (!user) {
            return res.status(404).json({ status: false, message: "User not Found" });
        }

        req.user = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({ loginfail: true, status: false, message: "Please Login" });
    }
};