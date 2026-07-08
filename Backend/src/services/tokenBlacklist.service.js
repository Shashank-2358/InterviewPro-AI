const jwt = require("jsonwebtoken")
const { redisClient } = require("../config/redis")

function getTokenTtlInSeconds(token) {
    const decoded = jwt.decode(token)
    const expiresAt = decoded?.exp

    if (!expiresAt) {
        return 24 * 60 * 60
    }

    const ttl = expiresAt - Math.floor(Date.now() / 1000)
    return ttl > 0 ? ttl : 1
}

function buildBlacklistKey(token) {
    return `blacklist:${token}`
}

async function blacklistToken(token) {
    const key = buildBlacklistKey(token)
    const ttl = getTokenTtlInSeconds(token)

    await redisClient.set(key, "1", { EX: ttl })
}

async function isTokenBlacklisted(token) {
    const key = buildBlacklistKey(token)
    const isBlacklisted = await redisClient.get(key)
    return Boolean(isBlacklisted)
}

module.exports = { blacklistToken, isTokenBlacklisted }
