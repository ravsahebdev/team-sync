const {
  checkInService,
  checkOutService,
  getMyAttendanceService,
  getTeamAttendanceService,
} = require("../services/attendance.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const checkInController = asyncHandler(async (req, res) => {
  const record = await checkInService(req.employee._id, req.body?.note);

  res
    .status(201)
    .json(new ApiResponse(201, "Checked in successfully", record));
});

const checkOutController = asyncHandler(async (req, res) => {
  const record = await checkOutService(req.employee._id, req.body?.note);

  res
    .status(200)
    .json(new ApiResponse(200, "Checked out successfully", record));
});

const getMyAttendanceController = asyncHandler(async (req, res) => {
  const data = await getMyAttendanceService(req.employee._id, req.query);

  res
    .status(200)
    .json(new ApiResponse(200, "Attendance fetched successfully", data));
});

const getTeamAttendanceController = asyncHandler(async (req, res) => {
  const data = await getTeamAttendanceService(req.query);

  res
    .status(200)
    .json(new ApiResponse(200, "Team attendance fetched successfully", data));
});

module.exports = {
  checkInController,
  checkOutController,
  getMyAttendanceController,
  getTeamAttendanceController,
};
