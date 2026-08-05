const app = require("./app");
const { connectRedis } = require("./config/redis");

require("dotenv").config();

const PORT = process.env.PORT || 5000;

connectRedis();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});