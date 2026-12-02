
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

// ========================================
// PROTECT PRIVATE ROUTES
// ========================================

const protect = async (req, res, next) => {

    // 1. Extract token from cookie
    const token = req.cookies?.token;

    // 2. Check if token exists
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized. Please log in."
        });
    }

    let decoded;

    // 3. Verify JWT
    try {

        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

    } catch (error) {

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Session expired. Please log in again."
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid authentication token"
        });
    }

    // 4. Validate decoded user ID
    if (
        typeof decoded.userId !== "string" ||
        !mongoose.isValidObjectId(decoded.userId)
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid authentication token"
        });
    }

    try {

        // 5. Find authenticated user
        const user = await User.findById(decoded.userId)
            .select("_id name email role isOnboarded");

        // 6. Check if user still exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account no longer exists"
            });
        }

        // 7. Attach user to request
        req.user = user;

        // 8. Continue to controller
        next();

    } catch (error) {

        console.error(
            "Authentication error:",
            error.name
        );

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};

module.exports = {
    protect
};
