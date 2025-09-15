import { Queue } from "bullmq";
import { redisConnection } from "../lib/redisconnection";

export const messageQueue = new Queue("chat-messages", {
  connection: redisConnection,
});
