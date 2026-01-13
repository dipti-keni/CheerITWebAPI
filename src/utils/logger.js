import winston from "winston";
import path from "path";
import fs from "fs";
import DailyRotateFile from "winston-daily-rotate-file";

const logDir = path.join(process.cwd(), "logs");
// const logFile = path.join(logDir, "app.log");

// // Ensure logs directory exists
// if (!fs.existsSync(logDir)) {
//   fs.mkdirSync(logDir, { recursive: true });
// }

// Ensure logs directory exists
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });

// Daily Rotate transport
const dailyRotateTransport = new DailyRotateFile({
  filename: path.join(logDir, "app-%DATE%.log"),
  datePattern: "YYYY-MM-DD",
  zippedArchive: true, // compress old logs
  maxSize: "5m", // max size per file
  maxFiles: "14d", // keep last 14 days
  level: "info",
  handleExceptions: true,
});

const logger = winston.createLogger({
  level: "info",
  levels: winston.config.npm.levels,
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message, ...meta }) => {
      // structured logging with optional meta
      const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : "";
      return `${timestamp} ${level}: ${message} ${metaStr}`;
    })
  ),
  transports: [
    // File transport for app.log
    // new winston.transports.File({
    //   filename: logFile,
    //   level: "info",
    //   handleExceptions: true,
    //   maxsize: 5 * 1024 * 1024, // 5MB per file
    //   maxFiles: 5, // keep last 5 logs
    // }),
    dailyRotateTransport,
    // Console transport for debugging
    new winston.transports.Console({
      level: "info",
    }),
  ],
  exitOnError: false,
});

// Test log to confirm logger works
logger.info("✅ Winston logger initialized");

export { logger };
