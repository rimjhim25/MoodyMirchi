
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const User = require("./models/User");

const app = express();

const PORT = process.env.PORT || 5000;

// CORS configuration
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

// Middleware
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

// Reject untrusted origins for browser write requests
app.use((req, res, next) => {

    const safeMethods = ["GET", "HEAD", "OPTIONS"];
    const origin = req.get("Origin");

    if (
        !safeMethods.includes(req.method) &&
        origin &&
        origin !== "http://localhost:5173"
    ) {
        return res.status(403).json({
            success: false,
            message: "Request origin is not allowed"
        });
    }

    next();
});

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "MoodyMirchi API is running 🌶️"
    });
});

// API routes
app.use("/api/auth", authRoutes);

// Start server
const startServer = async () => {

    try {

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        await connectDB();

        // Ensure User indexes are created
        await User.init();

        app.listen(PORT, () => {
            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });

    } catch (error) {

        console.error(
            "Server startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();