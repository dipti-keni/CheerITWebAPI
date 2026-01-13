import { logger } from "../utils/logger.js";

console.log("✅ requestLogger middleware loaded");

const requestTimer = (req, res, next) => {
  logger.info("📥 Incoming request"); // <-- FORCE LOG
  const start = process.hrtime();
  res.locals.aiTimeMs = 0;

  res.on("finish", () => {
    logger.info("📤 Response finished");
    const diff = process.hrtime(start);
    const totalMs = diff[0] * 1000 + diff[1] / 1e6;

    logger.info({
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      totalTimeMs: totalMs.toFixed(2),
      aiTimeMs: res.locals.aiTimeMs.toFixed(2),
    });
  });

  next();
};

export default requestTimer;
