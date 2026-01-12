import { getMediaDuration } from "../utils/getDuration";

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File not provided" });
    }

    const durationInSeconds = await getMediaDuration(req.file.path);

    // Example validation
    if (durationInSeconds > 30) {
      // 30 seconds
      return res.status(400).json({
        message: "Media duration exceeds 30 seconds",
      });
    }

    const file = req.file;

    const savedFile = await prisma.submissions.create({
      data: {
        event_id: "0a41baa1-7b86-49a1-947a-efd2891c37a4",
        user_id: "aed2cbf5-92ae-4e55-a0e9-9fa4e3dfa8bf",
        cheer_type: req.cheer_type,
        media_name: file.originalname,
        media_url: file.path,
        //fileType: file.mimetype,
        media_size: file.size,
        duration_seconds: durationInSeconds,
        submission_language: req.submission_language,
        status: "pending",
        consent_given: req.consent_given,
      },
    });

    res.status(201).json({
      message: "File uploaded successfully",
      file: savedFile,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
