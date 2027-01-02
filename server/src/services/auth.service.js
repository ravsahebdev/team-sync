const jwt = require("jsonwebtoken");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

const sanitizeEmployee = (employee) => {
  const safeEmployee =
    typeof employee.toObject === "function"
      ? employee.toObject()
      : { ...employee };
  delete safeEmployee.password;
  delete safeEmployee.refreshToken;
  return safeEmployee;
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

  employee.refreshToken = refreshToken;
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

  if (!employee || !employee.refreshToken || refreshToken !== employee.refreshToken) {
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

  await Employee.findOneAndUpdate({ refreshToken }, { refreshToken: "" });

  return null;
};

module.exports = {
  loginService,
  accessTokenService,
  logoutService,
};
