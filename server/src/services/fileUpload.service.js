const sendFiles = require("../config/imagekit");
const ApiError = require("../utils/ApiError");

const MAX_INLINE_AVATAR_BYTES = 1.5 * 1024 * 1024; // 1.5MB safety cap for DB fallback

const uploadFileService = async (file) => {
  if (!file || !file.buffer) {
    throw new ApiError(400, "File is required");
  }

  // Use ImageKit CDN when credentials are configured
  if (sendFiles.isImageKitConfigured()) {
    return await sendFiles(file.buffer, file.originalname);
  }

  // Persistent fallback (survives ephemeral hosts like Render free tier)
  if (file.buffer.length > MAX_INLINE_AVATAR_BYTES) {
    throw new ApiError(
      400,
      "Image is too large. Please upload an image under 1.5MB.",
    );
  }

  const mimeType = file.mimetype || "image/jpeg";
  const base64 = file.buffer.toString("base64");

  return {
    url: `data:${mimeType};base64,${base64}`,
    storage: "inline",
  };
};

module.exports = uploadFileService;
