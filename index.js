const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    // Join message
    socket.on("join_chat", (username) => {
        socket.data.username = username;

        io.emit("receive_message", {
            username: "System",
            message: `${username} joined the chat`,
            type: "notification"
        });
    });

    // Normal chat messages
    socket.on("send_message", (data) => {
        io.emit("receive_message", {
            username: data.username,
            message: data.message,
            type: "message"
        });
    });

    // User left
    socket.on("disconnect", () => {
        if (socket.data.username) {
            io.emit("receive_message", {
                username: "System",
                message: `${socket.data.username} left the chat`,
                type: "notification"
            });
        }
    });
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));
