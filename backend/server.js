import dotenv from "dotenv";
dotenv.config(); // ✅ Must be first — loads env vars before anything else uses them

import express from "express";
import cors from "cors";
import connectDB from "./config/database.js";
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import userCrudRoutes from "./routes/userCrudRoutes.js";
import userManagementRoutes from "./routes/userManagementRoutes.js";
import entRoutes from "./routes/entRoutes.js";
import obstetricsRoutes from "./routes/obstetricsRoutes.js";
import entLogRoutes from "./routes/entLogRoutes.js";
import obstetricsLogRoutes from "./routes/obstetricsLogRoutes.js";
import masterPatientRoutes from "./routes/masterPatientRoutes.js";
import reportsRoutes from "./routes/reportsRoutes.js";
import aiInsightRoutes from "./routes/aiInsight.js";

const app = express();

// ✅ CORS — allow frontend (Vite dev on 5173, or production URL)
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. Postman, curl, mobile apps)
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: Origin ${origin} not allowed`));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Profile Management API is running ✅",
    database: "path2wellness",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy",
    database: "path2wellness",
  });
});

// Routes
app.use("/api/users", userManagementRoutes); // Multi-collection user management
app.use("/api/users-legacy", userCrudRoutes); // Legacy CRUD routes
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/entcare", entRoutes);
app.use("/api/obstetricscare", obstetricsRoutes);
app.use("/api/ent", entLogRoutes);
app.use("/api/obstetrics", obstetricsLogRoutes);
app.use("/api/patients", masterPatientRoutes);
app.use("/api/reports", reportsRoutes);
app.use("/api/ai-insight", aiInsightRoutes);

const PORT = process.env.PORT || 5000;

// ✅ Connect to MongoDB, then start server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}).catch((err) => {
  console.error("❌ Failed to start server:", err.message);
  process.exit(1);
});
