import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dns from "node:dns";

// Use Google public DNS locally to resolve MongoDB Atlas SRV records
if (process.env.VERCEL !== "1") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}


import behaviorRoutes from "./routes/behavior.js";
// router for test operations (start/answer/submit) – not to be confused with the
// TestSession model defined in ../models/TestSession.js
import testRoutes from "./routes/tests.js";
import userRoutes from "./routes/userRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import studentRoutes from "./routes/students.js";
import moodRoutes from "./routes/moodRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());

/**
 * Reuse a single MongoDB connection across serverless invocations and local runs.
 */
async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI environment variable is not set");
  }

  if (!globalThis.__saahasMongoConn) {
    globalThis.__saahasMongoConn = mongoose
      .connect(process.env.MONGO_URI)
      .then((conn) => {
        console.log("✅ MongoDB Connected...");
        return conn;
      })
      .catch((err) => {
        globalThis.__saahasMongoConn = null;
        throw err;
      });
  }

  return globalThis.__saahasMongoConn;
}

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Ensure MongoDB is connected before handling API routes (needed on Vercel serverless cold starts)
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.log("❌ DB Connection Error:", err);
    res.status(500).json({ msg: "Database connection failed" });
  }
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use("/api/behavior", behaviorRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai", aiRoutes);

// Health check
app.get('/', (req, res) => {
  res.send("Saahas API is running smoothly!");
});

if (process.env.VERCEL !== "1") {
  connectDB().catch((err) => console.log("❌ DB Connection Error:", err));
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
}

export default app;