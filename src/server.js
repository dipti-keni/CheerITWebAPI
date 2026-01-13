import dotenv from "dotenv";
import app from "./app.js";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const prisma = new PrismaClient();

async function startServer() {
  try {
    console.log("Starting CheerITWebAPI...");

    // Connect to PostgreSQL via Prisma
    await prisma.$connect();
    console.log("Prisma connected successfully");

    if (!process.env.AI_API_BASE_URL) {
      throw new Error("AI_API_BASE_URL missing in .env");
    }

    // Use PORT from .env or default 3000
    const PORT = process.env.PORT || 3000;

    // Listen on all network interfaces
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Server failed to start:", err);
    process.exit(1);
  }
}

startServer();

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
