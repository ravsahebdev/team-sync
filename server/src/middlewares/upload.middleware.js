const multer = require("multer");
const ApiError = require("../utils/ApiError");

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
      return cb(
        new ApiError(
          400,
          "Only JPEG, PNG, WEBP, and GIF image files are allowed",
        ),
      );
    }
    cb(null, true);
  },
});

module.exports = upload;
