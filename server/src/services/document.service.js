const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Document = require("../models/document.model");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");
const {
  DOCUMENTS_UPLOAD_DIR,
} = require("../middlewares/documentUpload.middleware");

const ALLOWED_CATEGORIES = new Set([
  "documents",
  "spreadsheets",
  "presentations",
  "media",
]);
const ALLOWED_VISIBILITIES = new Set(["team", "admin"]);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const assertValidObjectId = (id, label = "document ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

const detectCategoryFromFile = (mimeType = "", originalName = "") => {
  const ext = path.extname(originalName).toLowerCase();
  if (
    mimeType.startsWith("image/") ||
    [".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"].includes(ext)
  ) {
    return "media";
  }
  if (
    mimeType.includes("spreadsheet") ||
    mimeType.includes("excel") ||
    mimeType === "text/csv" ||
    [".xls", ".xlsx", ".csv"].includes(ext)
  ) {
    return "spreadsheets";
  }
  if (
    mimeType.includes("presentation") ||
    mimeType.includes("powerpoint") ||
    [".ppt", ".pptx"].includes(ext)
  ) {
    return "presentations";
  }
  return "documents";
};

const safeUnlink = async (filePath) => {
  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    if (error?.code !== "ENOENT") {
      console.error("Failed to remove uploaded file:", error.message);
    }
  }
};

const uploadDocumentService = async (file, body = {}, user) => {
  if (!file) {
    throw new ApiError(400, "Please select a file to upload");
  }

  const rawTitle = typeof body.title === "string" ? body.title.trim() : "";
  const title = rawTitle || path.parse(file.originalname).name || "Untitled Document";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";

  const requestedCategory =
    typeof body.category === "string" ? body.category.trim().toLowerCase() : "";
  const category = ALLOWED_CATEGORIES.has(requestedCategory)
    ? requestedCategory
    : detectCategoryFromFile(file.mimetype, file.originalname);

  const requestedVisibility =
    typeof body.visibility === "string"
      ? body.visibility.trim().toLowerCase()
      : "team";
  const visibility =
    user.role === "admin" && ALLOWED_VISIBILITIES.has(requestedVisibility)
      ? requestedVisibility
      : "team";

  try {
    const doc = await Document.create({
      title,
      description,
      category,
      visibility,
      originalName: file.originalname,
      storedName: file.filename,
      mimeType: file.mimetype || "application/octet-stream",
      size: file.size,
      uploadedBy: user._id,
    });

    return await Document.findById(doc._id).populate(
      "uploadedBy",
      "name email role",
    );
  } catch (error) {
    await safeUnlink(file.path);
    throw error;
  }
};

const getDocumentsService = async (query = {}, user) => {
  const category =
    typeof query.category === "string"
      ? query.category.trim().toLowerCase()
      : "all";
  const search = typeof query.search === "string" ? query.search.trim() : "";

  const baseAccessFilter = user.role === "admin" ? {} : { visibility: "team" };
  const listFilter = { ...baseAccessFilter };

  if (category && category !== "all") {
    if (!ALLOWED_CATEGORIES.has(category)) {
      throw new ApiError(400, "Invalid document category");
    }
    listFilter.category = category;
  }

  if (search) {
    const escaped = escapeRegex(search);
    listFilter.$or = [
      { title: { $regex: escaped, $options: "i" } },
      { originalName: { $regex: escaped, $options: "i" } },
      { description: { $regex: escaped, $options: "i" } },
    ];
  }

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [documents, activeMembersCount, statsFacet] = await Promise.all([
    Document.find(listFilter)
      .populate("uploadedBy", "name email role")
      .sort({ createdAt: -1 }),
    Employee.countDocuments({ status: "active" }),
    Document.aggregate([
      { $match: baseAccessFilter },
      {
        $facet: {
          total: [{ $count: "count" }],
          shared: [{ $match: { visibility: "team" } }, { $count: "count" }],
          recent: [
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            { $count: "count" },
          ],
          byCategory: [{ $group: { _id: "$category", count: { $sum: 1 } } }],
        },
      },
    ]),
  ]);

  const facet = statsFacet[0] || {};
  const byCategory = {
    documents: 0,
    spreadsheets: 0,
    presentations: 0,
    media: 0,
  };
  for (const row of facet.byCategory || []) {
    if (Object.prototype.hasOwnProperty.call(byCategory, row._id)) {
      byCategory[row._id] = row.count;
    }
  }

  return {
    documents,
    stats: {
      totalDocuments: facet.total?.[0]?.count || 0,
      sharedFiles: facet.shared?.[0]?.count || 0,
      teamAccess: activeMembersCount,
      recentUploads: facet.recent?.[0]?.count || 0,
      byCategory,
    },
  };
};

const downloadDocumentService = async (docId, user) => {
  assertValidObjectId(docId, "document ID");

  const doc = await Document.findById(docId);
  if (!doc) {
    throw new ApiError(404, "Document not found");
  }

  if (doc.visibility === "admin" && user.role !== "admin") {
    throw new ApiError(403, "Access denied to this document");
  }

  const safeStoredName = path.basename(doc.storedName);
  const filePath = path.join(DOCUMENTS_UPLOAD_DIR, safeStoredName);

  try {
    await fs.promises.access(filePath, fs.constants.R_OK);
  } catch {
    throw new ApiError(404, "Document file is missing on server");
  }

  await Document.findByIdAndUpdate(doc._id, { $inc: { downloadCount: 1 } });

  return {
    filePath,
    originalName: doc.originalName,
    mimeType: doc.mimeType,
  };
};

const deleteDocumentService = async (docId, user) => {
  assertValidObjectId(docId, "document ID");

  const doc = await Document.findById(docId);
  if (!doc) {
    throw new ApiError(404, "Document not found");
  }

  const isOwner = String(doc.uploadedBy) === String(user._id);
  if (user.role !== "admin" && !isOwner) {
    throw new ApiError(403, "You do not have permission to delete this document");
  }

  await Document.findByIdAndDelete(doc._id);

  const safeStoredName = path.basename(doc.storedName);
  await safeUnlink(path.join(DOCUMENTS_UPLOAD_DIR, safeStoredName));

  return null;
};

module.exports = {
  detectCategoryFromFile,
  uploadDocumentService,
  getDocumentsService,
  downloadDocumentService,
  deleteDocumentService,
};
