const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(
            process.env.MONGO_URI,
            {
                dbName: "moodymirchi"
            }
        );

        console.log("MongoDB Connected Successfully!");

    } catch (error) {
        console.error("Database Error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;