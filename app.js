const authRoutes = require("./routes/authRoutes");
const cacheRoutes = require("./routes/cacheRoutes");
const express = require("express");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Express.js Authentication API"
    });
});

app.use("/api", authRoutes);
app.use("/api", cacheRoutes);
module.exports = app;