import { logger } from "../utils/logger.js";

export const requestLogger = (req, res, next) => {
  const start = process.hrtime();

  res.locals = res.locals || {};
  res.locals.dbTimeMs = 0;
  res.locals.aiTimeMs = 0;

  res.on("finish", () => {
    const diff = process.hrtime(start);
    const totalTimeMs = diff[0] * 1000 + diff[1] / 1e6;

    logger.info(`${req.method} ${req.originalUrl}`, {
      statusCode: res.statusCode,
      totalTimeMs: totalTimeMs.toFixed(2),
      dbTimeMs: res.locals.dbTimeMs.toFixed(2),
      aiTimeMs: res.locals.aiTimeMs.toFixed(2),
    });
  });

  next();
};
