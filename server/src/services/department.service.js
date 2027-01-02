const mongoose = require("mongoose");
const Department = require("../models/department.model");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");
const { createNotificationsForUsers } = require("./notification.service");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const assertValidObjectId = (id, label = "ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

const normalizeManagerId = async (manager) => {
  if (manager === undefined || manager === null || manager === "") {
    return null;
  }

  const managerId = String(manager).trim();
  if (!managerId) return null;

  assertValidObjectId(managerId, "manager ID");

  const managerExists = await Employee.exists({ _id: managerId });
  if (!managerExists) {
    throw new ApiError(404, "Selected manager not found");
  }

  return new mongoose.Types.ObjectId(managerId);
};

const normalizeEmployeeIds = (employees) => {
  if (!Array.isArray(employees)) {
    throw new ApiError(400, "Employees must be an array");
  }

  const uniqueIds = Array.from(
    new Set(
      employees
        .filter((val) => val !== null && val !== undefined && val !== "")
        .map((val) => String(val).trim())
        .filter(Boolean),
    ),
  );

  uniqueIds.forEach((id) => assertValidObjectId(id, "employee ID"));

  return uniqueIds.map((id) => new mongoose.Types.ObjectId(id));
};

const populateDepartmentQuery = (query) =>
  query
    .populate("manager", "name email")
    .populate("employees", "name email role");

const createDepartmentService = async (data = {}, actorId = null) => {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (!name) {
    throw new ApiError(400, "Department name is required");
  }

  const description =
    typeof data.description === "string" ? data.description.trim() : "";

  const existingDepartment = await Department.findOne({
    name: { $regex: `^${escapeRegex(name)}$`, $options: "i" },
  });
  if (existingDepartment) {
    throw new ApiError(409, "Department already exists");
  }

  const managerId = await normalizeManagerId(data.manager);
  const employeeIds =
    data.employees === undefined ? [] : normalizeEmployeeIds(data.employees);

  try {
    const department = await Department.create({
      name,
      description,
      manager: managerId,
      employees: employeeIds,
    });

    const populatedDepartment = await populateDepartmentQuery(
      Department.findById(department._id),
    );

    const recipients = [managerId, ...employeeIds].filter(Boolean);
    await createNotificationsForUsers({
      recipientIds: recipients.length > 0 ? recipients : [actorId],
      actorId,
      category: "departments",
      type: "department_created",
      preferenceKey: "departmentUpdates",
      title: "New Department Created",
      message: `Department "${name}" has been created and assigned.`,
      entityType: "department",
      entityId: department._id,
    });

    return populatedDepartment;
  } catch (error) {
    if (error?.code === 11000) {
      throw new ApiError(409, "Department already exists");
    }
    throw error;
  }
};

const getDepartmentsService = async () => {
  const departments = await populateDepartmentQuery(Department.find()).sort({
    createdAt: -1,
  });

  return departments;
};

const updateDepartmentService = async (
  departmentId,
  data = {},
  actorId = null,
) => {
  assertValidObjectId(departmentId, "department ID");

  const existingDepartment = await Department.findById(departmentId);
  if (!existingDepartment) {
    throw new ApiError(404, "Department not found");
  }

  const updateFields = {};

  if (data.name !== undefined) {
    const name = typeof data.name === "string" ? data.name.trim() : "";
    if (!name) {
      throw new ApiError(400, "Department name is required");
    }

    const duplicate = await Department.findOne({
      _id: { $ne: departmentId },
      name: { $regex: `^${escapeRegex(name)}$`, $options: "i" },
    });
    if (duplicate) {
      throw new ApiError(409, "Department with this name already exists");
    }

    updateFields.name = name;
  }

  if (data.description !== undefined) {
    updateFields.description =
      typeof data.description === "string" ? data.description.trim() : "";
  }

  if (data.manager !== undefined) {
    updateFields.manager = await normalizeManagerId(data.manager);
  }

  if (data.employees !== undefined) {
    updateFields.employees = normalizeEmployeeIds(data.employees);
  }

  try {
    const updatedDepartment = await populateDepartmentQuery(
      Department.findByIdAndUpdate(
        departmentId,
        { $set: updateFields },
        { new: true, runValidators: true },
      ),
    );

    if (!updatedDepartment) {
      throw new ApiError(404, "Department not found");
    }

    const recipients = [
      updatedDepartment.manager?._id || updatedDepartment.manager,
      ...(updatedDepartment.employees || []).map((emp) => emp?._id || emp),
    ].filter(Boolean);

    await createNotificationsForUsers({
      recipientIds: recipients.length > 0 ? recipients : [actorId],
      actorId,
      category: "departments",
      type: "department_updated",
      preferenceKey: "departmentUpdates",
      title: "Department Updated",
      message: `Department "${updatedDepartment.name}" details were updated.`,
      entityType: "department",
      entityId: updatedDepartment._id,
    });

    return updatedDepartment;
  } catch (error) {
    if (error?.code === 11000) {
      throw new ApiError(409, "Department with this name already exists");
    }
    throw error;
  }
};

const deleteDepartmentService = async (departmentId) => {
  assertValidObjectId(departmentId, "department ID");

  const deletedDepartment = await Department.findByIdAndDelete(departmentId);
  if (!deletedDepartment) {
    throw new ApiError(404, "Department not found");
  }

  return deletedDepartment;
};

const assignEmployeesService = async (
  departmentId,
  employees,
  actorId = null,
) => {
  assertValidObjectId(departmentId, "department ID");
  const employeeIds = normalizeEmployeeIds(employees);

  const department = await populateDepartmentQuery(
    Department.findByIdAndUpdate(
      departmentId,
      {
        $addToSet: {
          employees: {
            $each: employeeIds,
          },
        },
      },
      {
        new: true,
      },
    ),
  );

  if (!department) throw new ApiError(404, "Department not found");

  await createNotificationsForUsers({
    recipientIds: employeeIds,
    actorId,
    category: "departments",
    type: "department_assigned",
    preferenceKey: "departmentUpdates",
    title: "Added to Department",
    message: `You were added to the "${department.name}" department.`,
    entityType: "department",
    entityId: department._id,
  });

  return department;
};

const getDepartmentAnalyticsService = async () => {
  const analytics = await Department.aggregate([
    // Join Employees
    {
      $lookup: {
        from: "employees",
        localField: "employees",
        foreignField: "_id",
        as: "employeeDetails",
      },
    },
    // Join Manager
    {
      $lookup: {
        from: "employees",
        localField: "manager",
        foreignField: "_id",
        as: "managerDetails",
      },
    },
    // Add Counts
    {
      $addFields: {
        totalEmployees: {
          $size: "$employees",
        },
        manager: {
          $arrayElemAt: ["$managerDetails", 0],
        },
      },
    },
    // Clean Response
    {
      $project: {
        name: 1,
        description: 1,
        totalEmployees: 1,
        "manager.name": 1,
        "manager.email": 1,
      },
    },
  ]);

  return analytics;
};

module.exports = {
  createDepartmentService,
  getDepartmentsService,
  updateDepartmentService,
  deleteDepartmentService,
  assignEmployeesService,
  getDepartmentAnalyticsService,
};
