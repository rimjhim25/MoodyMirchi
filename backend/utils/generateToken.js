
const jwt = require("jsonwebtoken");

const generateToken = (res, userId) => {

    // Generate JWT
    const token = jwt.sign(
        { userId: userId.toString() },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d",
            algorithm: "HS256"
        }
    );

    // Read token expiry
    const { exp } = jwt.decode(token);

    // Store JWT in HTTP-only cookie
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: new Date(exp * 1000)
    });
};

module.exports = generateToken;