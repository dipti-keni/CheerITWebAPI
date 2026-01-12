export const MAX_FILE_SIZE_MB = Number(process.env.MAX_FILE_SIZE_MB || 50);
export const MAX_DURATION_SECONDS = Number(
  process.env.MAX_DURATION_SECONDS || 30
);

export const ALLOWED_VIDEO_TYPES = process.env.ALLOWED_VIDEO_TYPES
  ? process.env.ALLOWED_VIDEO_TYPES.split(",")
  : [];

export const ALLOWED_AUDIO_TYPES = process.env.ALLOWED_AUDIO_TYPES
  ? process.env.ALLOWED_AUDIO_TYPES.split(",")
  : [];
