const {
  allEmployeeService,
  singleEmployeeService,
  createEmployeeService,
  updateEmployeeService,
  deleteEmployeeService,
} = require("../services/employee.service");
const uploadFileService = require("../services/fileUpload.service");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

// all employee controller
const getAllEmployeeController = asyncHandler(async (req, res) => {
  const result = await allEmployeeService(req.query);

  res
    .status(200)
    .json(new ApiResponse(200, "Employees fetched successfully", result));
});

// upload employee profile avatar
const uploadProfileController = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "File is required");

  const result = await uploadFileService(req.file);

  req.employee.avatar = result.url;
  await req.employee.save();

  res
    .status(200)
    .json(new ApiResponse(200, "Profile uploaded", { avatar: result.url }));
});

// get single employee controller
const getSingleEmployeeController = asyncHandler(async (req, res) => {
  const { employee } = await singleEmployeeService(
    req.params.empId,
    req.employee,
  );

  res
    .status(200)
    .json(new ApiResponse(200, "Employee fetched successfully", employee));
});

// create employee controller
const createEmployeeController = asyncHandler(async (req, res) => {
  const { employee } = await createEmployeeService(req.body, req.employee);

  res
    .status(201)
    .json(new ApiResponse(201, "Employee created successfully", employee));
});

// update employee
const updateEmployeeController = asyncHandler(async (req, res) => {
  const { employee } = await updateEmployeeService(
    req.params.empId,
    req.body,
    req.employee,
  );

  res.status(200).json(new ApiResponse(200, "Employee updated", employee));
});

// delete employee
const deleteEmployeeController = asyncHandler(async (req, res) => {
  await deleteEmployeeService(req.params.empId, req.employee);

  res.status(200).json(new ApiResponse(200, "Employee deleted"));
});

module.exports = {
  getAllEmployeeController,
  getSingleEmployeeController,
  createEmployeeController,
  updateEmployeeController,
  deleteEmployeeController,
  uploadProfileController,
};
