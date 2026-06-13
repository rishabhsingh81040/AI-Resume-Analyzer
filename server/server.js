require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// Test Routes
app.get("/", (req, res) => {
  res.send("AI Resume Analyzer Backend Running");
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend Connected Successfully",
  });
});

// Debug (temporary)
console.log(
  "Gemini Key:",
  process.env.GEMINI_API_KEY
);

console.log(
  "JWT Secret:",
  process.env.JWT_SECRET
);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});