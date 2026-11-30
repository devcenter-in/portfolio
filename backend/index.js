import cors from "cors";
import express from "express";
import connectDb from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import blogRoutes from "./routes/blog.routes.js";

import "dotenv/config";

const MODE = process.env.MODE;
const PORT = process.env.POPRT || 5000;

const app = express();
app.use(express.json());

// Handle Cors
const allowedOrigins = [
  "http://localhost:3000", // Local web
  "http://192.168.0.108:5000", // Local backend
  "https://crm.yourdomain.com", // Production web
  "https://www.crm.yourdomain.com",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
    credentials: true,
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "device-remember-token",
      "Access-Control-Allow-Origin",
      "Origin",
      "Accept",
    ],
  }),
);

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ success: true, message: "Server is working correctly." });
});

app.use("/api/auth", authRoutes);
app.use("/api/blog", blogRoutes);

app.listen(PORT, () => {
  connectDb();
  console.log(`Server is running on port ${PORT} in ${MODE} mode.`);
});
