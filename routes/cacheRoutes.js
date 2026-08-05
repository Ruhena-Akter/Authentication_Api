const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
    saveCache,
    getCache,
} = require("../controllers/cacheController");

router.post("/cache", verifyToken, saveCache);

router.get("/cache", getCache);

module.exports = router;