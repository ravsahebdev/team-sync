const {
  createDepartmentService,
  getDepartmentsService,
  updateDepartmentService,
  deleteDepartmentService,
  assignEmployeesService,
  getDepartmentAnalyticsService,
} = require("../services/department.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const createDepartmentController = asyncHandler(async (req, res) => {
  const department = await createDepartmentService(req.body, req.employee._id);

  res
    .status(201)
    .json(new ApiResponse(201, "Department created successfully", department));
});

const getDepartmentsController = asyncHandler(async (req, res) => {
  const departments = await getDepartmentsService();

  res
    .status(200)
    .json(new ApiResponse(200, "Departments fetched successfully", departments));
});

const updateDepartmentController = asyncHandler(async (req, res) => {
  const department = await updateDepartmentService(
    req.params.id,
    req.body,
    req.employee._id,
  );

  res
    .status(200)
    .json(new ApiResponse(200, "Department updated successfully", department));
});

const deleteDepartmentController = asyncHandler(async (req, res) => {
  const department = await deleteDepartmentService(req.params.id);

  res
    .status(200)
    .json(new ApiResponse(200, "Department deleted successfully", department));
});

const assignEmployeesController = asyncHandler(async (req, res) => {
  const { employees } = req.body;

  const department = await assignEmployeesService(
    req.params.id,
    employees,
    req.employee._id,
  );
  res
    .status(200)
    .json(
      new ApiResponse(200, "Employees assigned to department", department),
    );
});

const getDepartmentAnalyticsController = asyncHandler(async (req, res) => {
  const analytics = await getDepartmentAnalyticsService();

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Department analytics fetched successfully",
        analytics,
      ),
    );
});

module.exports = {
  createDepartmentController,
  getDepartmentsController,
  updateDepartmentController,
  deleteDepartmentController,
  assignEmployeesController,
  getDepartmentAnalyticsController,
};
