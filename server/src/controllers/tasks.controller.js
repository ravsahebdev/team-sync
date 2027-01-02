const {
  createTaskService,
  getAllTasksService,
  singleTaskService,
  updateTaskService,
  deleteTaskService,
  assignTaskService,
  kanbanService,
  taskAnalyticService,
} = require("../services/tasks.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const createTaskController = asyncHandler(async (req, res) => {
  const task = await createTaskService(req.body, req.employee._id);

  res.status(201).json(new ApiResponse(201, "Task created successfully", task));
});

const getAllTasksController = asyncHandler(async (req, res) => {
  const result = await getAllTasksService(req.query, req.employee);

  res
    .status(200)
    .json(new ApiResponse(200, "Tasks fetched successfully", result));
});

const singleTaskController = asyncHandler(async (req, res) => {
  const task = await singleTaskService(req.params.taskId, req.employee);

  res.status(200).json(new ApiResponse(200, "Task fetched successfully", task));
});

const updateTaskStatusController = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const updatedTask = await updateTaskService(
    req.params.taskId,
    status,
    req.employee,
  );
  res
    .status(200)
    .json(
      new ApiResponse(200, "Task status updated successfully", updatedTask),
    );
});

const deleteTaskController = asyncHandler(async (req, res) => {
  await deleteTaskService(req.params.taskId);

  res.status(200).json(new ApiResponse(200, "Task deleted successfully"));
});

const assignTaskController = asyncHandler(async (req, res) => {
  const { assignedTo } = req.body;

  const task = await assignTaskService(
    req.params.taskId,
    assignedTo,
    req.employee._id,
  );

  res
    .status(200)
    .json(new ApiResponse(200, "Task assigned successfully", task));
});

const kanbanController = asyncHandler(async (req, res) => {
  const tasks = await kanbanService(req.employee);

  res.status(200).json(new ApiResponse(200, "Kanban tasks fetched", tasks));
});

const analyticsController = asyncHandler(async (req, res) => {
  const analytics = await taskAnalyticService(req.employee);

  res
    .status(200)
    .json(
      new ApiResponse(200, "Task analytics fetched successfully", analytics),
    );
});

module.exports = {
  createTaskController,
  getAllTasksController,
  singleTaskController,
  updateTaskStatusController,
  deleteTaskController,
  assignTaskController,
  kanbanController,
  analyticsController,
};
