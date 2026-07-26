const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Welcome to Team Mini App API!");
});


app.get("/api/info", (req, res) => {
  res.json({
    serverTime: new Date().toLocaleString(),
    status: "OK",
    memberCount: 3,
  });
});


app.get("/api/members", (req, res) => {
  res.json([
    { id: 1, name: "Lê Tiến Dũng", role: "Thành viên 1" },
    { id: 2, name: "Thành viên 2", role: "Thành viên 2" },
    { id: 3, name: "Thành viên 3", role: "Thành viên 3" },
  ]);
});


app.get("/health", (req, res) => {
  res.status(200).json({ status: "Healthy", uptime: process.uptime() });
});

module.exports = app;