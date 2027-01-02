const {
  uploadDocumentService,
  getDocumentsService,
  downloadDocumentService,
  deleteDocumentService,
} = require("../services/document.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const uploadDocumentController = asyncHandler(async (req, res) => {
  const document = await uploadDocumentService(req.file, req.body, req.employee);

  res
    .status(201)
    .json(new ApiResponse(201, "Document uploaded successfully", document));
});

const getDocumentsController = asyncHandler(async (req, res) => {
  const result = await getDocumentsService(req.query, req.employee);

  res
    .status(200)
    .json(new ApiResponse(200, "Documents fetched successfully", result));
});

const downloadDocumentController = asyncHandler(async (req, res) => {
  const { filePath, originalName, mimeType } = await downloadDocumentService(
    req.params.docId,
    req.employee,
  );

  res.setHeader("Content-Type", mimeType);
  res.download(filePath, originalName);
});

const deleteDocumentController = asyncHandler(async (req, res) => {
  await deleteDocumentService(req.params.docId, req.employee);

  res
    .status(200)
    .json(new ApiResponse(200, "Document deleted successfully"));
});

module.exports = {
  uploadDocumentController,
  getDocumentsController,
  downloadDocumentController,
  deleteDocumentController,
};
