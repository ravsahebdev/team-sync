const Task = require("../models/task.model");
const Employee = require("../models/employee.model");
const Department = require("../models/department.model");
const Document = require("../models/document.model");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const MAX_RESULTS_PER_GROUP = 5;

const globalSearchService = async (rawQuery = "", user) => {
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";

  if (query.length < 2) {
    return {
      query,
      tasks: [],
      employees: [],
      departments: [],
      documents: [],
      totalResults: 0,
    };
  }

  const regex = { $regex: escapeRegex(query), $options: "i" };
  const isAdmin = user.role === "admin";

  const taskFilter = {
    ...(isAdmin ? {} : { assignedTo: user._id }),
    $or: [{ title: regex }, { description: regex }],
  };

  const employeeFilter = {
    ...(isAdmin ? {} : { status: "active" }),
    $or: [{ name: regex }, { email: regex }, { department: regex }],
  };

  const departmentFilter = {
    $or: [{ name: regex }, { description: regex }],
  };

  const documentFilter = {
    ...(isAdmin ? {} : { visibility: "team" }),
    $or: [{ title: regex }, { originalName: regex }, { description: regex }],
  };

  const [tasks, employees, departments, documents] = await Promise.all([
    Task.find(taskFilter)
      .select("title status priority dueDate")
      .sort({ createdAt: -1 })
      .limit(MAX_RESULTS_PER_GROUP),
    isAdmin
      ? Employee.find(employeeFilter)
          .select("name email department role status")
          .sort({ name: 1 })
          .limit(MAX_RESULTS_PER_GROUP)
      : Promise.resolve([]),
    isAdmin
      ? Department.find(departmentFilter)
          .select("name description employees")
          .sort({ name: 1 })
          .limit(MAX_RESULTS_PER_GROUP)
      : Promise.resolve([]),
    Document.find(documentFilter)
      .select("title originalName category visibility")
      .sort({ createdAt: -1 })
      .limit(MAX_RESULTS_PER_GROUP),
  ]);

  const totalResults =
    tasks.length + employees.length + departments.length + documents.length;

  return {
    query,
    tasks,
    employees,
    departments,
    documents,
    totalResults,
  };
};

module.exports = {
  globalSearchService,
};
