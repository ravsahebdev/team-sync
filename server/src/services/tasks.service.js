const mongoose = require("mongoose");
const Task = require("../models/task.model");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");
const { createNotificationsForUsers } = require("./notification.service");

const ALLOWED_STATUSES = new Set(["todo", "in-progress", "completed"]);
const ALLOWED_PRIORITIES = new Set(["low", "medium", "high"]);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const assertValidObjectId = (id, label = "ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

const populateTaskQuery = (query) =>
  query
    .populate("assignedTo", "name email role")
    .populate("createdBy", "name email");

const createTaskService = async (data = {}, empId) => {
  const title = typeof data.title === "string" ? data.title.trim() : "";
  if (!title) {
    throw new ApiError(400, "Task title is required");
  }

  const assignedTo = data.assignedTo ? String(data.assignedTo).trim() : "";
  if (!assignedTo) {
    throw new ApiError(400, "Assigned employee is required");
  }
  assertValidObjectId(assignedTo, "assigned employee ID");

  const assigneeExists = await Employee.exists({ _id: assignedTo });
  if (!assigneeExists) {
    throw new ApiError(404, "Assigned employee not found");
  }

  const priority =
    data.priority !== undefined ? String(data.priority).trim() : "medium";
  if (!ALLOWED_PRIORITIES.has(priority)) {
    throw new ApiError(400, "Invalid task priority");
  }

  const status =
    data.status !== undefined ? String(data.status).trim() : "todo";
  if (!ALLOWED_STATUSES.has(status)) {
    throw new ApiError(400, "Invalid task status");
  }

  const description =
    typeof data.description === "string" ? data.description.trim() : "";

  let dueDate;
  if (data.dueDate !== undefined && data.dueDate !== null && data.dueDate !== "") {
    const parsedDate = new Date(data.dueDate);
    if (Number.isNaN(parsedDate.getTime())) {
      throw new ApiError(400, "Invalid due date");
    }
    dueDate = parsedDate;
  }

  const task = await Task.create({
    title,
    description,
    priority,
    status,
    assignedTo,
    createdBy: empId,
    ...(dueDate ? { dueDate } : {}),
  });

  const populatedTask = await populateTaskQuery(Task.findById(task._id));

  await createNotificationsForUsers({
    recipientIds: [assignedTo],
    actorId: empId,
    category: "tasks",
    type: "task_assigned",
    preferenceKey: "taskAssignments",
    title: "New Task Assigned",
    message: `You have been assigned "${title}" (${priority} priority).`,
    entityType: "task",
    entityId: task._id,
  });

  return populatedTask;
};

const getAllTasksService = async (query = {}, employee) => {
  const parsedPage = Number.parseInt(query.page, 10);
  const parsedLimit = Number.parseInt(query.limit, 10);

  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit =
    Number.isInteger(parsedLimit) && parsedLimit > 0
      ? Math.min(parsedLimit, 1000)
      : 10;
  const skip = (page - 1) * limit;

  const search = typeof query.search === "string" ? query.search.trim() : "";
  const status = typeof query.status === "string" ? query.status.trim() : "";
  const priority =
    typeof query.priority === "string" ? query.priority.trim() : "";
  const assignedTo =
    typeof query.assignedTo === "string" ? query.assignedTo.trim() : "";

  const filter = {};

  if (search) {
    filter.title = {
      $regex: escapeRegex(search),
      $options: "i",
    };
  }

  if (status) {
    filter.status = status;
  }

  if (priority) {
    filter.priority = priority;
  }

  if (employee.role === "employee") {
    filter.assignedTo = employee._id;
  } else if (assignedTo) {
    assertValidObjectId(assignedTo, "assigned employee ID");
    filter.assignedTo = assignedTo;
  }

  const [tasks, totalTasks] = await Promise.all([
    populateTaskQuery(Task.find(filter))
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    pagination: {
      total: totalTasks,
      page,
      limit,
      totalPages: Math.ceil(totalTasks / limit),
    },
  };
};

const singleTaskService = async (taskId, employee) => {
  assertValidObjectId(taskId, "task ID");

  const task = await populateTaskQuery(Task.findById(taskId));

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  if (
    employee &&
    employee.role === "employee" &&
    String(task.assignedTo?._id || task.assignedTo) !== String(employee._id)
  ) {
    throw new ApiError(403, "You can only view your assigned tasks");
  }

  return task;
};

const updateTaskService = async (taskId, status, employee) => {
  assertValidObjectId(taskId, "task ID");

  const normalizedStatus = typeof status === "string" ? status.trim() : "";
  if (!ALLOWED_STATUSES.has(normalizedStatus)) {
    throw new ApiError(400, "Invalid task status");
  }

  const task = await Task.findById(taskId);
  if (!task) throw new ApiError(404, "Task not found");

  if (
    employee.role === "employee" &&
    task.assignedTo.toString() !== employee._id.toString()
  ) {
    throw new ApiError(403, "You can only update your assigned tasks");
  }

  const previousStatus = task.status;
  task.status = normalizedStatus;
  await task.save();

  const populatedTask = await populateTaskQuery(Task.findById(task._id));

  if (previousStatus !== normalizedStatus) {
    const actorIdStr = String(employee._id);
    const recipients = [task.createdBy, task.assignedTo].filter(
      (id) => id && String(id) !== actorIdStr,
    );
    const targetRecipients =
      recipients.length > 0 ? recipients : [task.createdBy || employee._id];

    await createNotificationsForUsers({
      recipientIds: targetRecipients,
      actorId: employee._id,
      category: "tasks",
      type: "task_status_updated",
      preferenceKey: "taskUpdates",
      title: "Task Status Updated",
      message: `"${task.title}" moved from ${previousStatus} to ${normalizedStatus}.`,
      entityType: "task",
      entityId: task._id,
    });
  }

  return populatedTask;
};

const deleteTaskService = async (taskId) => {
  assertValidObjectId(taskId, "task ID");

  const deleted = await Task.findByIdAndDelete(taskId);
  if (!deleted) {
    throw new ApiError(404, "Task not found");
  }

  return null;
};

const assignTaskService = async (taskId, assignedTo, actorId = null) => {
  assertValidObjectId(taskId, "task ID");

  const normalizedAssignee = assignedTo ? String(assignedTo).trim() : "";
  if (!normalizedAssignee) {
    throw new ApiError(400, "Assigned employee is required");
  }
  assertValidObjectId(normalizedAssignee, "assigned employee ID");

  const [task, assigneeExists] = await Promise.all([
    Task.findById(taskId),
    Employee.exists({ _id: normalizedAssignee }),
  ]);

  if (!task) throw new ApiError(404, "Task not found");
  if (!assigneeExists) throw new ApiError(404, "Assigned employee not found");

  task.assignedTo = normalizedAssignee;
  await task.save();

  const populatedTask = await populateTaskQuery(Task.findById(task._id));

  await createNotificationsForUsers({
    recipientIds: [normalizedAssignee],
    actorId,
    category: "tasks",
    type: "task_reassigned",
    preferenceKey: "taskAssignments",
    title: "Task Reassigned to You",
    message: `Task "${task.title}" has been assigned to you.`,
    entityType: "task",
    entityId: task._id,
  });

  return populatedTask;
};

const kanbanService = async (employee) => {
  const filter = {};

  if (employee.role === "employee") {
    filter.assignedTo = employee._id;
  }

  const tasks = await populateTaskQuery(Task.find(filter)).sort({
    createdAt: -1,
  });

  return {
    todo: tasks.filter((task) => task.status === "todo"),
    inProgress: tasks.filter((task) => task.status === "in-progress"),
    completed: tasks.filter((task) => task.status === "completed"),
  };
};

const taskAnalyticService = async (employee) => {
  const matchStage = {};

  if (employee.role === "employee") {
    matchStage.assignedTo = employee._id;
  }

  const analytics = await Task.aggregate([
    {
      $match: matchStage,
    },
    {
      $facet: {
        totalTasks: [
          {
            $count: "count",
          },
        ],
        tasksByStatus: [
          {
            $group: {
              _id: "$status",
              count: {
                $sum: 1,
              },
            },
          },
        ],
        tasksByPriority: [
          {
            $group: {
              _id: "$priority",
              count: {
                $sum: 1,
              },
            },
          },
        ],
        completedTasks: [
          {
            $match: {
              status: "completed",
            },
          },
          {
            $count: "count",
          },
        ],
        pendingTasks: [
          {
            $match: {
              status: {
                $ne: "completed",
              },
            },
          },
          {
            $count: "count",
          },
        ],
      },
    },
  ]);

  return analytics[0];
};

module.exports = {
  createTaskService,
  getAllTasksService,
  singleTaskService,
  updateTaskService,
  deleteTaskService,
  assignTaskService,
  kanbanService,
  taskAnalyticService,
};
