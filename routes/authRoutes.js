const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
    login,
    profile,
    logout,
} = require("../controllers/authController");

router.post("/login", login);

router.get("/profile", verifyToken, profile);
router.post("/logout", logout);

module.exports = router;