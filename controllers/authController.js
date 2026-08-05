const {
    generateAccessToken,
    generateRefreshToken,
} = require("../utils/jwt");

const hardcodedUser = {
    email: "student@gmail.com",
    password: "123456",
};

const login = (req, res) => {
    const { email, password } = req.body;

    if (
        email !== hardcodedUser.email ||
        password !== hardcodedUser.password
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password",
        });
    }

    const payload = {
        email: hardcodedUser.email,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
    });

    res.json({
        success: true,
        accessToken,
    });
};

const profile = (req, res) => {
    res.json({
        success: true,
        message: "Welcome to your profile.",
    });
};
const logout = (req, res) => {
    res.clearCookie("refreshToken");

    res.json({
        success: true,
        message: "Logout successful",
    });
};

module.exports = {
    login,
    profile,
    logout,
};