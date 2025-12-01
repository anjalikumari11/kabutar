const socket = io();
let username = "";

function joinChat() {
    username = document.getElementById("username").value;

    if (!username) {
        alert("Enter your name!");
        return;
    }

    // Hide join box show chat
    document.getElementById("joinBox").style.display = "none";
    document.getElementById("chatBox").style.display = "block";

    // Send username to server
    socket.emit("join_chat", username);
}

// Receiving messages
socket.on("receive_message", (data) => {
    const messages = document.getElementById("messages");
    const div = document.createElement("div");

    if (data.type === "notification") {
        div.className = "notification";
        div.innerText = data.message;
    } 
    else {
        div.className = data.username === username ? "myMsg" : "otherMsg";
        div.innerText = `${data.username}: ${data.message}`;
    }

    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
});

function sendMsg() {
    const msg = document.getElementById("msgInput").value;

    if (msg === "") return;

    socket.emit("send_message", {
        username,
        message: msg
    });

    document.getElementById("msgInput").value = "";
}
