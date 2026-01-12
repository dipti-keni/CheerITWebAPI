const prisma = require("../prisma/client");
const asyncHandler = require("../utils/asyncHandler");
const { getMediaDuration } = require("../utils/mediaDuration");

const MAX_DURATION = 30; // seconds

exports.uploadSubmission = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File is required" });
  }

  // Validate duration
  const duration = await getMediaDuration(req.file.path);

  if (duration > MAX_DURATION) {
    return res.status(400).json({
      message: "File duration must be 30 seconds or less",
    });
  }

  // Save submission
  const submission = await prisma.submission.create({
    data: {
      cheer_type: req.body.cheer_type,
      media_url: `/uploads/${req.file.filename}`,
      media_name: req.file.originalname,
      media_size: req.file.size / (1024 * 1024), // MB
      duration_seconds: Math.round(duration),
      submission_language: req.body.submission_language,
      status: "PENDING",
      consent_given: req.body.consent_given === "true",
      event_id: req.body.event_id,
      user_id: req.body.user_id,
    },
  });

  res.status(201).json({
    message: "Submission uploaded successfully",
    submission,
  });
});
