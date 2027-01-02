const jwt = require("jsonwebtoken");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

const DEFAULT_NOTIFICATION_PREFERENCES = {
  taskAssignments: true,
  taskUpdates: true,
  departmentUpdates: true,
  teamActivity: true,
  emailNotifications: false,
};

const DEMO_PROFILES = {
  admin: {
    name: "Demo Admin",
    email: "demo.admin@teamsync.demo",
    role: "admin",
    department: "Management",
    status: "active",
  },
  employee: {
    name: "Ananya Deshmukh",
    email: "ananya.deshmukh@teamsync.demo",
    role: "employee",
    department: "Engineering",
    status: "active",
  },
};

const ALLOWED_PREFERENCE_KEYS = Object.keys(DEFAULT_NOTIFICATION_PREFERENCES);

const normalizeNotificationPreferences = (prefs) => {
  const source =
    prefs && typeof prefs.toObject === "function"
      ? prefs.toObject()
      : prefs || {};

  return ALLOWED_PREFERENCE_KEYS.reduce((acc, key) => {
    acc[key] =
      typeof source[key] === "boolean"
        ? source[key]
        : DEFAULT_NOTIFICATION_PREFERENCES[key];
    return acc;
  }, {});
};

const MAX_ACTIVE_SESSIONS = 10;

const sanitizeEmployee = (employee) => {
  const safeEmployee =
    typeof employee.toObject === "function"
      ? employee.toObject()
      : { ...employee };
  delete safeEmployee.password;
  delete safeEmployee.refreshToken;
  delete safeEmployee.refreshTokens;
  safeEmployee.notificationPreferences = normalizeNotificationPreferences(
    safeEmployee.notificationPreferences,
  );
  return safeEmployee;
};

const appendRefreshToken = (employee, newRefreshToken) => {
  const existing = Array.isArray(employee.refreshTokens)
    ? employee.refreshTokens.filter(Boolean)
    : [];
  if (employee.refreshToken && !existing.includes(employee.refreshToken)) {
    existing.push(employee.refreshToken);
  }
  const next = [...existing.filter((t) => t !== newRefreshToken), newRefreshToken].slice(
    -MAX_ACTIVE_SESSIONS,
  );
  employee.refreshToken = newRefreshToken;
  employee.refreshTokens = next;
};

const loginService = async (email, password) => {
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!normalizedEmail || typeof password !== "string" || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const employee = await Employee.findOne({ email: normalizedEmail });

  if (!employee) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (employee.status === "inactive") {
    throw new ApiError(
      403,
      "Your account is inactive. Please contact your administrator.",
    );
  }

  const isMatch = await employee.comparePassword(password);

  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password");
  }

  const accessToken = generateAccessToken(employee._id);
  const refreshToken = generateRefreshToken(employee._id);

  appendRefreshToken(employee, refreshToken);
  await employee.save();

  return {
    employee: sanitizeEmployee(employee),
    accessToken,
    refreshToken,
  };
};

const demoLoginService = async (role) => {
  if (process.env.ENABLE_DEMO_LOGIN === "false") {
    throw new ApiError(403, "Demo login is currently disabled.");
  }

  const normalizedRole =
    typeof role === "string" ? role.trim().toLowerCase() : "";
  const profile = DEMO_PROFILES[normalizedRole];

  if (!profile) {
    throw new ApiError(400, "Demo role must be either admin or employee");
  }

  let employee = await Employee.findOne({ email: profile.email });

  if (!employee) {
    employee = await Employee.create({
      ...profile,
      password: process.env.DEMO_USER_PASSWORD || "Demo@123",
    });
  } else if (employee.status !== "active" || employee.role !== profile.role) {
    employee.status = "active";
    employee.role = profile.role;
  }

  const accessToken = generateAccessToken(employee._id);
  const refreshToken = generateRefreshToken(employee._id);

  appendRefreshToken(employee, refreshToken);
  await employee.save();

  return {
    employee: sanitizeEmployee(employee),
    accessToken,
    refreshToken,
  };
};

const accessTokenService = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token not found");
  }

  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired refresh token");
  }

  const employee = await Employee.findById(decoded.empId);

  const storedTokens = Array.isArray(employee?.refreshTokens)
    ? employee.refreshTokens
    : [];
  const hasMatchingToken =
    Boolean(employee) &&
    (storedTokens.includes(refreshToken) ||
      (Boolean(employee.refreshToken) && refreshToken === employee.refreshToken));

  if (!hasMatchingToken) {
    throw new ApiError(401, "Invalid refresh token");
  }

  if (employee.status === "inactive") {
    throw new ApiError(
      403,
      "Your account is inactive. Please contact your administrator.",
    );
  }

  const newAccessToken = generateAccessToken(employee._id);

  return {
    newAccessToken,
  };
};

const logoutService = async (refreshToken) => {
  if (!refreshToken) return null;

  const employee = await Employee.findOne({
    $or: [{ refreshTokens: refreshToken }, { refreshToken }],
  });

  if (!employee) return null;

  const remaining = (employee.refreshTokens || []).filter(
    (token) => token && token !== refreshToken,
  );
  employee.refreshTokens = remaining;
  if (employee.refreshToken === refreshToken) {
    employee.refreshToken = remaining[remaining.length - 1] || "";
  }
  await employee.save();

  return null;
};

const changePasswordService = async (empId, currentPassword, newPassword) => {
  if (
    typeof currentPassword !== "string" ||
    !currentPassword ||
    typeof newPassword !== "string" ||
    !newPassword
  ) {
    throw new ApiError(400, "Current password and new password are required");
  }

  if (newPassword.length < 6) {
    throw new ApiError(400, "New password must be at least 6 characters");
  }

  if (newPassword === currentPassword) {
    throw new ApiError(
      400,
      "New password must be different from your current password",
    );
  }

  const employee = await Employee.findById(empId);
  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }

  const isMatch = await employee.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(401, "Current password is incorrect");
  }

  const accessToken = generateAccessToken(employee._id);
  const refreshToken = generateRefreshToken(employee._id);

  employee.password = newPassword;
  employee.refreshToken = refreshToken;
  employee.refreshTokens = [refreshToken];
  await employee.save();

  return {
    accessToken,
    refreshToken,
  };
};

const getPreferencesService = async (empId) => {
  const employee = await Employee.findById(empId).select(
    "notificationPreferences",
  );
  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }

  return normalizeNotificationPreferences(employee.notificationPreferences);
};

const updatePreferencesService = async (empId, data = {}) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new ApiError(400, "Invalid notification preferences payload");
  }

  const updateFields = {};

  for (const key of ALLOWED_PREFERENCE_KEYS) {
    if (data[key] !== undefined) {
      if (typeof data[key] !== "boolean") {
        throw new ApiError(400, `Preference "${key}" must be a boolean`);
      }
      updateFields[`notificationPreferences.${key}`] = data[key];
    }
  }

  if (Object.keys(updateFields).length === 0) {
    throw new ApiError(400, "No valid notification preferences provided");
  }

  const employee = await Employee.findByIdAndUpdate(
    empId,
    { $set: updateFields },
    { new: true },
  ).select("notificationPreferences");

  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }

  return normalizeNotificationPreferences(employee.notificationPreferences);
};

module.exports = {
  DEFAULT_NOTIFICATION_PREFERENCES,
  normalizeNotificationPreferences,
  loginService,
  demoLoginService,
  accessTokenService,
  logoutService,
  changePasswordService,
  getPreferencesService,
  updatePreferencesService,
};
