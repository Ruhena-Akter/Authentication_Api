const { client } = require("../config/redis");

const saveCache = async (req, res) => {
    const { title, message } = req.body;

    await client.set(
        "cacheData",
        JSON.stringify({ title, message }),
        {
            EX: 300,
        }
    );

    res.json({
        success: true,
        message: "Data stored successfully",
    });
};

const getCache = async (req, res) => {
    const data = await client.get("cacheData");

    if (!data) {
        return res.json({
            success: false,
            message: "No cache data found",
        });
    }

    res.json({
        success: true,
        data: JSON.parse(data),
    });
};

module.exports = {
    saveCache,
    getCache,
};