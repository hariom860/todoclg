const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// ✅ MongoDB Atlas Connection (UPDATE THIS)
//mongoose.connect("mongodb://127.0.0.1:27017/todoApp")
mongoose.connect("mongodb+srv://hh9941784_db_user:India%40522@cluster1.kyvgzbz.mongodb.net/todoApp")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/todos", require("./routes/todos"));

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});