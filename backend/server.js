
const express = require("express");
const cors = require("cors");
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});
console.log("PORT:", process.env.PORT);

console.log(
    "MONGO_URI loaded:",
    Boolean(process.env.MONGO_URI)
);

const uri = process.env.MONGO_URI;

console.log("URI exists:", Boolean(uri));
console.log("Valid prefix:", uri?.startsWith("mongodb+srv://"));
console.log("Contains @:", uri?.includes("@"));
console.log("Contains host:", uri?.includes(".mongodb.net"));
console.log("Contains placeholder:", uri?.includes("<password>"));
console.log("Contains spaces:", /\s/.test(uri || ""));
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// API Routes
app.get("/", (req, res) => {
    res.json({
        message: "Hey Baddie! MoodyMirchi API is alive."
    });
});

// Server Configuration
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`MoodyMirchi server running on port ${PORT}`);
    });
};

startServer();
