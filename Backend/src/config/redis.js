const { createClient } = require("redis")

const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379"

const redisClient = createClient({
    url: redisUrl,
    socket: {
        reconnectStrategy: () => false
    }
})

redisClient.on("error", (err) => {
    console.error("Redis Client Error:", err.message)
})

async function connectToRedis() {
    if (redisClient.isOpen) {
        return
    }

    await redisClient.connect()
    console.log("Connected to Redis")
}

module.exports = { redisClient, connectToRedis }
