import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes";
import leadRoutes from "./routes/leadRoutes";

dotenv.config();

const app = express();

/* ===== MIDDLEWARE ===== */
app.use(cors());
app.use(express.json());

/* ===== ROOT ROUTES ===== */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Smart Leads API Running",
  });
});

app.get("/api/test", (req, res) => {
  res.status(200).json({
    message: "API test route working",
  });
});

/* ===== API ROUTES ===== */
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

/* ===== GLOBAL ERROR (OPTIONAL) ===== */
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

export default app;