import { io } from "socket.io-client";

const socket = io("http://localhost:8080");

socket.on("connect", () => {
  // console.log("connected:", socket.id);
  socket.emit("join-poll", "test-poll-1");
});

socket.on("poll-updated", (poll) => {
  // console.log("update received:", poll);
});

socket.on("connect_error", (err) => {
  console.error("connection error:", err.message);
});
