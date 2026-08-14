import express from "express";
import cors from "cors";
import authRoutes from "./features/authentication/routes/auth.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to JAGA Backend API 🚀",
  });
});

export default app;