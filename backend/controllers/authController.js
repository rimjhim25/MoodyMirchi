
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// ========================================
// REGISTER USER
// POST /api/auth/register
// ========================================

const registerUser = async (req, res) => {

    try {

        // 1. Extract user information
        const { name, email, password } = req.body || {};

        // 2. Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields"
            });
        }

        // 3. Normalize user information
        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // 4. Validate name
        if (
            normalizedName.length < 2 ||
            normalizedName.length > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Name must contain 2 to 100 characters"
            });
        }

        // 5. Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailRegex.test(normalizedEmail) ||
            normalizedEmail.length > 254
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        // 6. Validate password
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                success: false,
                message: "Password exceeds the supported length"
            });
        }

        // 7. Check if user already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        // 8. Hash password
        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        // 9. Create new user
        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword
        });

        // 10. Generate authentication token
        generateToken(res, user._id);

        // 11. Return successful response
        return res.status(201).json({
            success: true,
            message: "Welcome to MoodyMirchi!",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isOnboarded: user.isOnboarded
            }
        });

    } catch (error) {

        // Handle duplicate email database error
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid registration information"
            });
        }

        console.error("Registration error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};

// LOGIN

const loginUser = async (req, res) => {

    try {

        // 1. Extract credentials
        const { email, password } = req.body || {};

        // 2. Validate required fields
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter your email and password"
            });
        }

        // 3. Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // 4. Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailRegex.test(normalizedEmail) ||
            normalizedEmail.length > 254
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        // 5. Validate password length
        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                success: false,
                message: "Password exceeds the supported length"
            });
        }

        // 6. Find existing user
        const user = await User.findOne({
            email: normalizedEmail
        }).select("+password");

        // 7. Check if user exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 8. Verify password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 9. Generate authentication token
        generateToken(res, user._id);

        // 10. Return successful response
        return res.status(200).json({
            success: true,
            message: "Welcome back to MoodyMirchi!",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isOnboarded: user.isOnboarded
            }
        });

    } catch (error) {

        console.error("Login error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};


// ========================================
// GET CURRENT AUTHENTICATED USER
// GET /api/auth/me
// ========================================

const getMe = (req, res) => {

    return res.status(200).json({
        success: true,
        user: {
            _id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
            isOnboarded: req.user.isOnboarded
        }
    });
};

const logoutUser = (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/"
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
    logoutUser
};