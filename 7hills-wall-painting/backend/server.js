require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const authRoutes = require("./routes/authRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const machineRoutes = require("./routes/machineRoutes");

const requiredEnv = ["MONGO_URI", "JWT_SECRET", "ADMIN_EMAIL"].filter(
  (key) => !process.env[key]?.trim()
);
const databaseName = process.env.MONGO_DB_NAME?.trim();
if (!process.env.ADMIN_PASSWORD?.trim() && !process.env.ADMIN_PASSWORD_HASH?.trim()) {
  requiredEnv.push("ADMIN_PASSWORD (or ADMIN_PASSWORD_HASH)");
}
if (requiredEnv.length) {
  console.error(`Missing required environment variables: ${requiredEnv.join(", ")}`);
  process.exit(1);
}

const app = express();
const defaultFrontendOrigins =
  process.env.NODE_ENV === "production"
    ? ["https://digital-wall-painting-machine.onrender.com"]
    : ["http://localhost:5173"];
const configuredFrontendOrigins = (process.env.FRONTEND_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) => {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("FRONTEND_ORIGIN entries must use HTTP or HTTPS.");
    }
    return url.origin;
  });
const frontendOrigins = [...new Set([...defaultFrontendOrigins, ...configuredFrontendOrigins])];

app.use(cors({ origin: frontendOrigins }));
app.use(express.json({ limit: "1mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads"), {
  fallthrough: true,
  maxAge: process.env.NODE_ENV === "production" ? "1h" : 0,
  setHeaders(res) {
    res.setHeader("Cache-Control", "public, max-age=3600");
  }
}));
app.get("/", (_req, res) => res.send("7Hills API is running."));
app.use("/api/auth", authRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/machines", machineRoutes);
app.use((err, _req, res, _next) => {
  console.error("Request failed:", err);
  const statusCode =
    err.statusCode ||
    err.status ||
    (err.name === "MulterError" ? (err.code === "LIMIT_FILE_SIZE" ? 413 : 400) : 500);
  res.status(statusCode).json({
    message: statusCode < 500 ? err.message : "Request failed."
  });
});

const PORT = process.env.PORT || 5000;
const mongoOptions = databaseName ? { dbName: databaseName } : {};
mongoose
  .connect(process.env.MONGO_URI, mongoOptions)
  .then(() => {
    console.log(`MongoDB connected to database "${mongoose.connection.name}".`);
    const server = app.listen(PORT, () => console.log(`7Hills API listening on port ${PORT}.`));
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use. Stop the other process or set PORT to a free port.`);
      } else {
        console.error("HTTP server failed to start:", err.message);
      }
      process.exit(1);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
