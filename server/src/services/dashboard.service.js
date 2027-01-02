const Employee = require("../models/employee.model");
const Task = require("../models/task.model");

const dashboardStatsService = async (employee) => {
  const taskMatchStage = {};

  if (employee.role === "employee") {
    taskMatchStage.assignedTo = employee._id;
  }

  const [
    totalEmployees,
    totalTasks,
    completedTask,
    pendingTask,
    recentTasks,
  ] = await Promise.all([
    Employee.countDocuments(),
    Task.countDocuments(taskMatchStage),
    Task.countDocuments({
      ...taskMatchStage,
      status: "completed",
    }),
    Task.countDocuments({
      ...taskMatchStage,
      status: {
        $ne: "completed",
      },
    }),
    Task.find(taskMatchStage)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  return {
    totalEmployees,
    totalTasks,
    completedTask,
    pendingTask,
    recentTasks,
  };
};

module.exports = {
  dashboardStatsService,
};
