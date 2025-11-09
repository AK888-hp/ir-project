import express, { Application, Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import imageRoutes from "./routes/imageRoutes";
import searchRoutes from "./routes/searchRoutes";

// Load environment variables
dotenv.config();

// Initialize app
const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use("/api/images", imageRoutes);
app.use("/api/search", searchRoutes);

// ✅ Global error handler — catches *all* uncaught route/multer/cloudinary errors
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("❌ Global error handler caught:", err);

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    // Include stack trace only in development
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
