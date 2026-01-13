import prisma from "../prisma/client.js";
import asyncHandler from "../utils/asyncHandler.js";
import { getMediaDuration } from "../utils/mediaDuration.js";
import { validateFile } from "../utils/validateFile.js";
import { analyzeWithAI } from "../services/ai.service.js";
import { interpretAIResult } from "../utils/aiDecision.js";
import { logger } from "../utils/logger.js";
// import { callAI } from '../services/aiService.js';
import path from "path";
import fs from "fs";

import {
  MAX_FILE_SIZE_MB,
  MAX_DURATION_SECONDS,
  ALLOWED_VIDEO_TYPES,
  ALLOWED_AUDIO_TYPES,
} from "../config/upload.config.js";

export const submitMedia = async (req, res) => {
  // Start total API timer
  const apiStart = process.hrtime();

  // Initialize locals for timing
  res.locals = res.locals || {};
  res.locals.dbTimeMs = 0;
  res.locals.aiTimeMs = 0;

  try {
    const file = req.file;

    const validation = validateFile(req.file);

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const aiResult = await analyzeWithAI(file.path, res);

    const decision = interpretAIResult(aiResult);
    if (!decision.success) {
      return res.status(400).json(decision);
    }

    // if (!aiResult.approved) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "AI validation failed",
    //     reason: aiResult.reason,
    //   });
    // }
    const dbStart = process.hrtime();
    const submission = await prisma.submission.create({
      data: {
        cheer_type: req.body.cheer_type,
        media_url: req.file.path.replace(/\\/g, "/"),
        media_name: req.file.originalname,
        media_size: Number(req.file.size), // IMPORTANT
        duration_seconds: 10, // TEMP HARDCODE
        submission_language: req.body.submission_language,
        status: "APPROVED",
        consent_given: req.body.consent_given === "true",
        event_id: req.body.event_id,
        user_id: req.body.user_id,
      },
    });

    const dbDiff = process.hrtime(dbStart);
    const dbTimeMs = dbDiff[0] * 1000 + dbDiff[1] / 1e6;
    res.locals.dbTimeMs += dbTimeMs;

    logger.info("DB call completed", {
      dbTimeMs: res.locals.dbTimeMs.toFixed(2),
    });

    res.status(201).json(submission);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
    logger.error("API error", { message: err.message });
  } finally {
    // 6️⃣ Total API processing time log
    const apiDiff = process.hrtime(apiStart);
    const totalTimeMs = apiDiff[0] * 1000 + apiDiff[1] / 1e6;

    logger.info(`${req.method} ${req.originalUrl} completed`, {
      statusCode: res.statusCode,
      totalTimeMs: totalTimeMs.toFixed(2),
      dbTimeMs: res.locals.dbTimeMs.toFixed(2),
      aiTimeMs: res.locals.aiTimeMs.toFixed(2),
    });
  }
};

// function validateFileType(file) {
//   const allowedTypes = [...ALLOWED_VIDEO_TYPES, ...ALLOWED_AUDIO_TYPES];

//   if (!allowedTypes.includes(file.mimetype)) {
//     // throw new Error(`Unsupported file type: ${file.mimetype}`);
//     return res
//       .status(400)
//       .json({ message: `Unsupported file type: ${file.mimetype}` });
//   }
// }

// function validateFileSize(file) {
//   const sizeInMB = file.size / (1024 * 1024);

//   if (sizeInMB > MAX_FILE_SIZE_MB) {
//     // throw new Error(`File size exceeds ${MAX_FILE_SIZE_MB} MB`);
//     return res
//       .status(400)
//       .json({ message: `File size exceeds ${MAX_FILE_SIZE_MB} MB` });
//   }
// }

export const validateSubmission = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // validateFileType(file);
    // validateFileSize(file);

    const allowedTypes = [...ALLOWED_VIDEO_TYPES, ...ALLOWED_AUDIO_TYPES];
    const ext = path.extname(file.originalname).toLowerCase();

    if (!allowedTypes.includes(ext)) {
      // throw new Error(`Unsupported file type: ${file.mimetype}`);
      return res
        .status(400)
        .json({ message: `Unsupported file type: ${file.mimetype}` });
    }

    // const duration = await validateDuration(file.path);

    // if ( (file.size / (1024 * 1024)) > 50) {
    //   return res.status(400).json({ message: "File exceeds 50MB limit" });
    // }

    const duration = await getMediaDuration(req.file.path);

    if (duration > MAX_DURATION_SECONDS) {
      fs.unlinkSync(req.file.path); // delete invalid file
      return res.status(400).json({ message: "Duration must be ≤ 30 seconds" });
    }

    return res.json({
      valid: true,
      fileType: file.mimetype,
      fileSizeMB: (file.size / (1024 * 1024)).toFixed(2),
      durationSeconds: Math.round(duration),
    });
  } catch (error) {
    return res.status(400).json({
      valid: false,
      message: error.message,
    });
  }
};

// export const createSubmission = asyncHandler(async (req, res) => {
//   console.log("REQ FILE:", req.file);
//   console.log("REQ BODY:", req.body);
//   if (!req.file) {
//     return res.status(400).json({ message: "File is required" });
//   }

//   const duration = await getMediaDuration(req.file.path);

//   if (duration > MAX_DURATION) {
//     fs.unlinkSync(req.file.path); // delete invalid file
//     return res.status(400).json({ message: "Duration must be ≤ 30 seconds" });
//   }

//   const submission = await prisma.submission.create({
//     data: {
//       cheer_type: req.body.cheer_type,
//       media_url: `/uploads/submissions/${req.file.filename}`,
//       media_name: req.file.originalname,
//       media_size: req.file.size / (1024 * 1024), // MB
//       duration_seconds: Math.round(duration),
//       submission_language: req.body.submission_language,
//       status: "PENDING",
//       consent_given: req.body.consent_given === "true",
//       event_id: req.body.event_id,
//       user_id: req.body.user_id,
//     },
//   });

//   res.status(201).json(submission);
// });

// export const validateSubmission = async (req, res) => {
//   const {
//     event_id,
//     user_id,
//     cheer_type,
//     submission_language,
//     consent_given,
//     file_name,
//     file_size_mb
//   } = req.body;

//   if (!consent_given) {
//     return res.status(400).json({ message: "Consent is required" });
//   }

//   if (file_size_mb > 50) {
//     return res.status(400).json({ message: "File exceeds 50MB limit" });
//   }

//   // Check event
//   const event = await prisma.event.findUnique({ where: { event_id } });
//   if (!event) {
//     return res.status(404).json({ message: "Invalid event" });
//   }

//   // Check user
//   const user = await prisma.user.findUnique({ where: { user_id } });
//   if (!user) {
//     return res.status(404).json({ message: "Invalid user" });
//   }

//   return res.json({
//     valid: true,
//     message: "Submission validated successfully"
//   });
// };

export const createSubmission = async (req, res) => {
  try {
    console.log("📦 FILE:", req.file);
    console.log("🧾 BODY:", req.body);

    const submission = await prisma.submission.create({
      data: {
        cheer_type: req.body.cheer_type,
        media_url: req.file.path.replace(/\\/g, "/"),
        media_name: req.file.originalname,
        media_size: Number(req.file.size), // IMPORTANT
        duration_seconds: 10, // TEMP HARDCODE
        submission_language: req.body.submission_language,
        status: "PENDING",
        consent_given: req.body.consent_given === "true",
        event_id: req.body.event_id,
        user_id: req.body.user_id,
      },
    });

    res.status(201).json(submission);
  } catch (error) {
    console.error("🔥 PRISMA ERROR:", error);
    res.status(500).json({
      message: "DB insert failed",
      error: error.message,
    });
  }
};

export const downloadSubmissionFile = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const submission = await prisma.submission.findUnique({
    where: { submission_id: id },
  });

  if (!submission) {
    return res.status(404).json({ message: "Submission not found" });
  }

  //   const filePath = path.resolve(`.${submission.media_url}`);

  const filePath = path.join(process.cwd(), submission.media_url);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "File not found on server" });
  }

  res.download(filePath, submission.media_name);
});

export const getSubmissions = asyncHandler(async (req, res) => {
  const submissions = await prisma.submission.findMany();
  res.json(submissions);
});

export const getSubmissionById = asyncHandler(async (req, res) => {
  const submission = await prisma.submission.findUnique({
    where: { submission_id: req.params.id },
  });
  res.json(submission);
});

export const deleteSubmission = asyncHandler(async (req, res) => {
  await prisma.submission.delete({
    where: { submission_id: req.params.id },
  });
  res.json({ message: "Submission deleted" });
});
