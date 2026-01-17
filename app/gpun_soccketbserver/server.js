const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const readline = require("readline");
const { on } = require("cluster");

const app = express();
const server = http.createServer(app);

// tạo socket server
const io = new Server(server, {
  cors: {
    origin: "*",   // sau này nhớ giới hạn domain
  },
});

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});1

// lắng nghe kết nối từ client
io.on("connection", (socket) => {
  console.log("Client đã kết nối:", socket.id);

  // Web → C#
  socket.on("toCSharp", (data) => {
    console.log("➡️ Lệnh từ Web:", data);
    socket.broadcast.emit("toCSharp", data);
  }); 

  // C# → Web
  socket.on("sensorData", (data) => {
    console.log("📡 Dữ liệu từ PLC:", data);
    socket.broadcast.emit("sensorData", data);
  });
  // Ngắt kết nối
  socket.on("forceDisconnect", () => {
    socket.emit("forceDisconnect");
    console.log("❌ Client ngắt:", socket.id);
  });
  // Cho phép kết nối lại
  socket.on("allowReconnect", () => {
    socket.emit("allowReconnect");
    console.log("🔄 Client kết nối lại:", socket.id);
  });

});
