const { createClient } = require('redis');

const path = require('path');
if (!process.env.REDIS_PASS) {
    require('dotenv').config({ path: path.join(__dirname, '../../.env') });
}
const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'coastwise-sister-retropolished-13891.db.redis.io',
        port: 10834
    }
});

redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
});

module.exports = redisClient;