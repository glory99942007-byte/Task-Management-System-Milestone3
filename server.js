// server.js
// Entry point of the application.

const dotenv = require("dotenv");
dotenv.config(); // load variables from .env

const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Allows the server to read JSON sent in the request body
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running",
  });
});

// All task routes start with /api/tasks
app.use("/api/tasks", taskRoutes);

// Error handling must be LAST
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to the database first, then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
  });
});
