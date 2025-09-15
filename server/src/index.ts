import WebSocket, { WebSocketServer } from "ws";
import { messageQueue } from "./queue/messageQueue";

const wss = new WebSocketServer({ port: 8080 }, () =>
  console.log("Server started on port 8080!")
);

wss.on("connection", (ws: WebSocket) => {
  console.log("Client connected");

  ws.on("message", async (event: WebSocket.RawData) => {
    try {
      // event is a Buffer or string, convert to string first
      const messageStr = event.toString();
      const message = JSON.parse(messageStr);

      if (message.type === "add" && message.payload) {
        const { roomId, userId, message: userMessage } = message.payload;

        const res = await messageQueue.add("store-message", {
          roomId,
          userId,
          message: userMessage,
          timestamp: new Date().toISOString(),
        });

        if (res) {
          console.log("Message pushed to queue!");
        }
      }
    } catch (error) {
      console.error("Failed to process message:", error);
    }
  });
});

wss.on("error", (error) => console.error("WebSocket Server Error:", error));
