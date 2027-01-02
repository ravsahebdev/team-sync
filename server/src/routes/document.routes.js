const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const documentUpload = require("../middlewares/documentUpload.middleware");
const {
  uploadDocumentController,
  getDocumentsController,
  downloadDocumentController,
  deleteDocumentController,
} = require("../controllers/document.controller");

const router = express.Router();

router.get("/", authMiddleware, getDocumentsController);
router.post(
  "/upload",
  authMiddleware,
  documentUpload.single("file"),
  uploadDocumentController,
);
router.get("/:docId/download", authMiddleware, downloadDocumentController);
router.delete("/:docId", authMiddleware, deleteDocumentController);

module.exports = router;
