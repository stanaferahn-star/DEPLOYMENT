import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import dotenv from "dotenv";

dotenv.config();

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(), 
  limiter: Ratelimit.fixedWindow(10, "20 s"), 
  analytics: false 
});

export default ratelimit;