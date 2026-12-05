const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://fullstack-museon.vercel.app"
    ],
    credentials: true
}));
app.use(express.json());

// Connect MongoDB
connectDB();

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to MUSEON API 🚀");
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api", profileRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`MUSEON Server running on port ${PORT}`);
});