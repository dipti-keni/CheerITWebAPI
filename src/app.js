// const express = require("express");
// const cors = require("cors");

// const createCrudRoutes = require("./routes/crud.routes");

// const submissionValidation = require("./validations/submission.validation");

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// const uploadRoutes = require("./routes/upload.routes");
// const eventRoutes = require("./routes/event.routes");
// const submissionUploadRoutes = require("./routes/submissionUpload.routes");

// app.use("/api", uploadRoutes);
// app.use("/api/events", eventRoutes);
// app.use("/api/submissions", submissionUploadRoutes);
// app.use(
//   "/api/submissions",
//   createCrudRoutes("submission", "submission_id", submissionValidation)
// );

// module.exports = app;
import express from "express";
// import { PrismaClient } from "@prisma/client";
import userRoutes from "./routes/user.routes.js";
import venueRoutes from "./routes/venue.routes.js";
import eventRoutes from "./routes/event.routes.js";
import submissionRoutes from "./routes/submission.routes.js";
// import dotenv from "dotenv";

// dotenv.config(); // Load .env

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use((req, res, next) => {
  console.log("🔥 Incoming:", req.method, req.url);
  next();
});

app.use("/api/users", userRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/submissions", submissionRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// // Start server function
// async function startServer() {
//   try {
//     console.log("Starting CheerITWebAPI...");

//     // Connect to Prisma
//     await prisma.$connect();
//     console.log("Prisma connected successfully");

//     // Use PORT from .env or default 3000
//     const PORT = process.env.PORT || 3000;

//     // Bind to all interfaces for Nginx
//     app.listen(PORT, "0.0.0.0", () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (err) {
//     console.error("Server failed to start:", err);
//     process.exit(1);
//   }
// }

// startServer();

export default app;
