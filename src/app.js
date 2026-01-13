import express from "express";
// import { PrismaClient } from "@prisma/client";
import userRoutes from "./routes/user.routes.js";
import venueRoutes from "./routes/venue.routes.js";
import eventRoutes from "./routes/event.routes.js";
import submissionRoutes from "./routes/submission.routes.js";
import requestTimer from "./middlewares/requestTimer.js";
import { requestLogger } from "./middlewares/requestLogger.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use((req, res, next) => {
  console.log("🔥 Incoming:", req.method, req.url);
  next();
});

app.use(requestTimer);

app.use(requestLogger); // MUST be here

app.get("/test-log", (req, res) => {
  res.send("OK");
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
