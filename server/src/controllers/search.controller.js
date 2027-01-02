const { globalSearchService } = require("../services/search.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const globalSearchController = asyncHandler(async (req, res) => {
  const results = await globalSearchService(req.query.q, req.employee);

  res
    .status(200)
    .json(new ApiResponse(200, "Search results fetched successfully", results));
});

module.exports = {
  globalSearchController,
};
