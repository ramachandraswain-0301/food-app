const Redis = require("ioredis");

const redis = new Redis({
    port: process.env.redis_port,          // Redis port
    host: process.env.redis_host, 
})

const checkRedis = () => {
  redis.on("connect", () => console.log("Redis: Connected"));
  redis.on("ready", () => console.log("Redis: Ready to use"));
  redis.on("error", (err) => console.error("Redis: Error", err));
  redis.on("close", () => console.log("Redis: Connection closed"));
  redis.on("reconnecting", () => console.log("Redis: Reconnecting"));
};

module.exports={redis,checkRedis};
