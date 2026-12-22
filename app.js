const express = require("express");

const app = express();

app.use(express.json());

// หน้าแรก
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to CI/CD Demo API",
    status: "running",
  });
});

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "ci-cd-demo",
  });
});

// API ตัวอย่าง
app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from Express CI/CD Pipeline!",
    version: "1.0.1",
  });
});

module.exports = app;
