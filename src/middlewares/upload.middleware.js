import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "uploads/submissions";

import {
  MAX_FILE_SIZE_MB,
  MAX_DURATION_SECONDS,
  ALLOWED_VIDEO_TYPES,
  ALLOWED_AUDIO_TYPES,
} from "../config/upload.config.js";

// ensure directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    ...(process.env.ALLOWED_VIDEO_TYPES || "").split(","),
    ...(process.env.ALLOWED_AUDIO_TYPES || "").split(","),
  ];
  const ext = file.mimetype.toLowerCase();

  if (!allowedTypes.includes(ext)) {
    // return cb(new Error("Only audio and video files are allowed"));
    const err = new Error(
      "Invalid file type. Only audio and video files allowed"
    );
    err.code = "INVALID_FILE_TYPE";
    return cb(err, false);
  }

  cb(null, true);
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB
  },
});
