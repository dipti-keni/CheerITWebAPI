export function validateFile(file) {
  if (!file) {
    return { valid: false, message: "No file uploaded" };
  }

  const maxSizeMB = Number(process.env.MAX_FILE_SIZE_MB || 50);

  const allowedTypes = [
    ...(process.env.ALLOWED_VIDEO_TYPES || "").split(","),
    ...(process.env.ALLOWED_AUDIO_TYPES || "").split(","),
  ]
    .map((t) => t.trim())
    .filter(Boolean);

  if (!allowedTypes.includes(file.mimetype)) {
    return {
      valid: false,
      message: `Invalid file type: ${file.mimetype}`,
    };
  }

  if (file.size > maxSizeMB * 1024 * 1024) {
    return {
      valid: false,
      message: `File size exceeds ${maxSizeMB} MB`,
    };
  }

  return {
    valid: true,
    isVideo: file.mimetype.startsWith("video/"),
    isAudio: file.mimetype.startsWith("audio/"),
  };
}
