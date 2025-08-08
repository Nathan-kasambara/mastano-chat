const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const chatHistory = [];

app.use(express.static(path.join(__dirname, 'public')));

wss.on('connection', (ws) => {
  ws.username = "Anonymous";

  // Send chat history to new client
  chatHistory.forEach(msg => ws.send(msg));

  ws.on('message', (msg) => {
    const message = msg.toString();  // Convert Buffer to string

    if (message.startsWith("SETNAME:")) {
      ws.username = message.split("SETNAME:")[1];
      const joinMsg = `${ws.username} joined the chat.`;
      chatHistory.push(joinMsg);
      broadcast(joinMsg);
    } else {
      const fullMsg = `${ws.username}: ${message}`;
      chatHistory.push(fullMsg);
      broadcast(fullMsg);
    }
  });

  ws.on('close', () => {
    const leaveMsg = `${ws.username} left the chat.`;
    chatHistory.push(leaveMsg);
    broadcast(leaveMsg);
  });
});

function broadcast(message) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
