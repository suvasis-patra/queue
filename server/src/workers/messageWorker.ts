import { Worker } from "bullmq";
import { redisConnection } from "../lib/redisconnection";

interface StoreMessageJobData {
  roomId: string;
  userId: string;
  message: string;
  timestamp: string;
}

const messageWorker = new Worker<StoreMessageJobData>(
  "chat-messages",
  async (job) => {
    const { roomId, userId, message, timestamp } = job.data;
    // DB operation
    console.log("job picked by worker", "ROOMID:", roomId, "USERID: ", userId);
  },
  { connection: redisConnection }
);

messageWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed: Message saved.`);
});

messageWorker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});

export default messageWorker;
