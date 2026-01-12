require("dotenv").config();
const prisma = require("./src/prisma/client");

async function test() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected");
    await prisma.$disconnect();
  } catch (err) {
    console.error("❌ Connection failed", err);
  }
}

test();
