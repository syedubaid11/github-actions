const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

// Which server handled this request — key for learning load balancing
const SERVER_ID = process.env.SERVER_ID || os.hostname();

let requestCount = 0;

app.get("/", (req, res) => {
  requestCount++;
  res.json({
    message: "Hello from DevOps Learning App!",
    server: SERVER_ID,
    requestsHandled: requestCount,
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", server: SERVER_ID });
});

app.get("/info", (req, res) => {
  res.json({
    server: SERVER_ID,
    nodeVersion: process.version,
    uptime: Math.floor(process.uptime()) + "s",
    memory: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + "MB",
  });
});

app.listen(PORT, () => {
  console.log(`Server ${SERVER_ID} running on port ${PORT}`);
});
