const mongoose = require("mongoose");
const Employee = require("../models/employee.model");
const Department = require("../models/department.model");
const Notification = require("../models/notification.model");
const ApiError = require("../utils/ApiError");
const { createNotificationsForUsers } = require("./notification.service");

const ALLOWED_ROLES = new Set(["admin", "employee"]);
const ALLOWED_STATUSES = new Set(["active", "inactive"]);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const assertValidObjectId = (id, label = "employee ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

const sanitizeEmployee = (employee) => {
  const safeEmployee =
    typeof employee.toObject === "function"
      ? employee.toObject()
      : { ...employee };
  delete safeEmployee.password;
  delete safeEmployee.refreshToken;
  delete safeEmployee.refreshTokens;
  return safeEmployee;
};

const allEmployeeService = async (query = {}) => {
  const parsedPage = Number.parseInt(query.page, 10);
  const parsedLimit = Number.parseInt(query.limit, 10);

  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit =
    Number.isInteger(parsedLimit) && parsedLimit > 0
      ? Math.min(parsedLimit, 1000)
      : 20;

  const skip = (page - 1) * limit;

  // FILTER VALUES
  const search = typeof query.search === "string" ? query.search.trim() : "";
  const role = typeof query.role === "string" ? query.role.trim() : "";
  const department =
    typeof query.department === "string" ? query.department.trim() : "";
  const status = typeof query.status === "string" ? query.status.trim() : "";

  // DYNAMIC FILTER OBJECT
  const filter = {};

  if (search) {
    filter.name = {
      $regex: escapeRegex(search),
      $options: "i",
    };
  }

  if (role) {
    filter.role = role;
  }

  if (department) {
    filter.department = {
      $regex: `^${escapeRegex(department)}$`,
      $options: "i",
    };
  }

  if (status) {
    filter.status = status;
  }

  const [employees, totalEmployees] = await Promise.all([
    Employee.find(filter)
      .select("-password -refreshToken -refreshTokens")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Employee.countDocuments(filter),
  ]);

  return {
    employees,
    pagination: {
      total: totalEmployees,
      page,
      limit,
      totalPages: Math.ceil(totalEmployees / limit),
    },
  };
};

const singleEmployeeService = async (empId, currentUser) => {
  if (!empId) throw new ApiError(400, "Employee ID is required");
  assertValidObjectId(empId, "employee ID");

  if (
    currentUser &&
    currentUser.role !== "admin" &&
    String(currentUser._id) !== String(empId)
  ) {
    throw new ApiError(403, "Access denied. Insufficient permissions");
  }

  const employee = await Employee.findById(empId).select(
    "-password -refreshToken -refreshTokens",
  );

  if (!employee) throw new ApiError(404, "Employee not found");

  return {
    employee,
  };
};

const createEmployeeService = async (data = {}, currentUser = null) => {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email =
    typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  const password = typeof data.password === "string" ? data.password : "";

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email, and password are required");
  }

  if (password.length < 6) {
    throw new ApiError(400, "Password must be at least 6 characters");
  }

  const role = data.role !== undefined ? String(data.role).trim() : "employee";
  if (!ALLOWED_ROLES.has(role)) {
    throw new ApiError(400, "Invalid role");
  }

  const status =
    data.status !== undefined ? String(data.status).trim() : "active";
  if (!ALLOWED_STATUSES.has(status)) {
    throw new ApiError(400, "Invalid status");
  }

  const department =
    typeof data.department === "string" && data.department.trim()
      ? data.department.trim()
      : "common";

  const avatar = typeof data.avatar === "string" ? data.avatar.trim() : "";

  const existingEmployee = await Employee.findOne({ email });
  if (existingEmployee) {
    throw new ApiError(409, "Employee already exists with this email");
  }

  try {
    const employee = await Employee.create({
      name,
      email,
      password,
      role,
      department,
      status,
      avatar,
    });

    const safeEmployee = sanitizeEmployee(employee);

    const admins = await Employee.find({
      role: "admin",
      status: "active",
    }).select("_id");
    const adminIds = admins.map((a) => a._id);

    await Promise.all([
      createNotificationsForUsers({
        recipientIds: adminIds,
        actorId: currentUser?._id || null,
        category: "team",
        type: "team_member_added",
        preferenceKey: "teamActivity",
        title: "New Team Member Added",
        message: `${name} joined as ${role} in ${department}.`,
        entityType: "employee",
        entityId: employee._id,
      }),
      createNotificationsForUsers({
        recipientIds: [employee._id],
        actorId: currentUser?._id || null,
        category: "team",
        type: "team_member_added",
        preferenceKey: "teamActivity",
        title: "Welcome to TeamSync",
        message: `Your account has been created in the ${department} department.`,
        entityType: "employee",
        entityId: employee._id,
      }),
    ]);

    return {
      employee: safeEmployee,
    };
  } catch (error) {
    if (error?.code === 11000) {
      throw new ApiError(409, "Employee already exists with this email");
    }
    throw error;
  }
};

const updateEmployeeService = async (empId, data = {}, currentUser) => {
  assertValidObjectId(empId, "employee ID");

  const isSelf = currentUser && String(currentUser._id) === String(empId);
  const updateFields = {};

  if (data.name !== undefined) {
    const name = typeof data.name === "string" ? data.name.trim() : "";
    if (!name) throw new ApiError(400, "Employee name is required");
    updateFields.name = name;
  }

  if (data.email !== undefined) {
    const email =
      typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
    if (!email) throw new ApiError(400, "Email is required");

    const duplicate = await Employee.findOne({
      _id: { $ne: empId },
      email,
    });
    if (duplicate) {
      throw new ApiError(409, "Employee already exists with this email");
    }

    updateFields.email = email;
  }

  if (data.role !== undefined) {
    const role = String(data.role).trim();
    if (!ALLOWED_ROLES.has(role)) {
      throw new ApiError(400, "Invalid role");
    }
    if (isSelf && role !== currentUser.role) {
      throw new ApiError(400, "You cannot change your own role");
    }
    updateFields.role = role;
  }

  if (data.status !== undefined) {
    const status = String(data.status).trim();
    if (!ALLOWED_STATUSES.has(status)) {
      throw new ApiError(400, "Invalid status");
    }
    if (isSelf && status === "inactive") {
      throw new ApiError(400, "You cannot deactivate your own account");
    }
    updateFields.status = status;
    if (status === "inactive") {
      updateFields.refreshToken = "";
      updateFields.refreshTokens = [];
    }
  }

  if (data.department !== undefined) {
    const department =
      typeof data.department === "string" ? data.department.trim() : "";
    updateFields.department = department || "common";
  }

  if (data.avatar !== undefined) {
    updateFields.avatar =
      typeof data.avatar === "string" ? data.avatar.trim() : "";
  }

  try {
    const employee = await Employee.findByIdAndUpdate(
      empId,
      { $set: updateFields },
      { new: true, runValidators: true },
    ).select("-password -refreshToken -refreshTokens");

    if (!employee) {
      throw new ApiError(404, "Employee not found");
    }

    return {
      employee,
    };
  } catch (error) {
    if (error?.code === 11000) {
      throw new ApiError(409, "Employee already exists with this email");
    }
    throw error;
  }
};

const deleteEmployeeService = async (empId, currentUser) => {
  assertValidObjectId(empId, "employee ID");

  if (currentUser && String(currentUser._id) === String(empId)) {
    throw new ApiError(400, "You cannot delete your own account");
  }

  const employee = await Employee.findByIdAndDelete(empId);

  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }

  await Promise.all([
    Department.updateMany(
      { employees: employee._id },
      { $pull: { employees: employee._id } },
    ),
    Department.updateMany(
      { manager: employee._id },
      { $set: { manager: null } },
    ),
    Notification.deleteMany({ recipient: employee._id }),
  ]);

  return null;
};

module.exports = {
  allEmployeeService,
  singleEmployeeService,
  createEmployeeService,
  updateEmployeeService,
  deleteEmployeeService,
};
