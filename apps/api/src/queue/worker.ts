import IORedis from "ioredis";

const redis = new IORedis(process.env.REDIS_URL || "redis://127.0.0.1:6379");

redis.subscribe("skill-analysis", (err) => {
  if (!err) console.log("Subscribed to skill-analysis queue");
});

redis.on("message", async (channel, message) => {
  console.log(`Processing job from ${channel}:`, message);
  // call analyzers + update DB here
});
