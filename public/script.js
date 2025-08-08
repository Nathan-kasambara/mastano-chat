let username = "";
while (!username) {
  username = prompt("Enter your name:");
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

function sendMessage() {
  const message = msgInput.value.trim();
  if (message) {
    socket.send(message);
    addMessage(`${username}: ${message}`, true);
    msgInput.value = "";
    msgInput.focus();
  }
}

msgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

function addMessage(message, isOwn = false) {
  const div = document.createElement("div");
  div.className = "message" + (isOwn ? " you" : "");
  const timestamp = new Date().toLocaleTimeString();

  if (message.includes(":")) {
    const [user, ...rest] = message.split(":");
    const msgContent = rest.join(":");
    div.innerHTML = `[${timestamp}] <span class="username">${user}</span><span class="content">: ${msgContent}</span>`;
  } else {
    div.innerHTML = `[${timestamp}] <span class="content">${message}</span>`;
  }

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
