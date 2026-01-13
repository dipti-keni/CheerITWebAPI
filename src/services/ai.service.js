import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import { logger } from "../utils/logger.js";

export async function analyzeWithAI(filePath, res) {
  const start = process.hrtime();

  const form = new FormData();
  form.append("file", fs.createReadStream(filePath));

  const response = await axios.post(
    `${process.env.AI_API_BASE_URL}${process.env.AI_ANALYZE_ENDPOINT}`,
    form,
    {
      headers: form.getHeaders(),
      timeout: 60000,
    }
  );

  const diff = process.hrtime(start);
  const aiTimeMs = diff[0] * 1000 + diff[1] / 1e6;

  // store in res.locals for middleware logging
  res.locals.aiTimeMs = aiTimeMs;

  // log AI processing
  logger.info("AI API processed", { aiTimeMs: aiTimeMs.toFixed(2) });

  return response.data;
}
