"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

export default function SocketTest() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL);

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
      setStatus("Connected successfully!");

      // Test joining a poll room
      socket.emit("join-poll", "test-poll-123");
    });

    socket.on("connect_error", (error) => {
      console.error("Connection error:", error.message);
      setStatus("Connection failed!");
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
      setStatus("Disconnected");
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return <h2>Socket Status: {status}</h2>;
}
