let username = "";
while (!username.trim()) {
  username = prompt("Enter your name:").trim();
}

const chatBox = document.getElementById("chat");
const msgInput = document.getElementById("msg");
const socket = new WebSocket(`ws://${location.host}`);

socket.addEventListener("open", () => {
  socket.send(`SETNAME:${username}`);
  addMessage("✅ Connected to server", false);
});

socket.addEventListener("message", (event) => {
  addMessage(event.data, false);
});

msgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

function sendMessage() {
  const message = msgInput.value.trim();
  if (message !== "") {
    socket.send(message);
    addMessage(`${username}: ${message}`, true);
    msgInput.value = "";
    msgInput.focus();
  }
}

function addMessage(message, isOwn = false) {
  const div = document.createElement("div");
  div.className = "message" + (isOwn ? " you" : "");
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (message.includes(":")) {
    const splitIndex = message.indexOf(":");
    const user = message.substring(0, splitIndex);
    const msgContent = message.substring(splitIndex + 1).trim();
    div.innerHTML = `[${timestamp}] <span class="username">${user}</span><span class="content">: ${msgContent}</span>`;
  } else {
    div.innerHTML = `[${timestamp}] <span class="content">${message}</span>`;
  }

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
