const jwt = require("jsonwebtoken");
const Employee = require("../models/employee.model");

const extractBearerToken = (authHeader = "") => {
  if (typeof authHeader !== "string") return "";
  if (!authHeader.startsWith("Bearer ")) return "";
  return authHeader.slice(7).trim();
};

const authMiddleware = async (req, res, next) => {
  try {
    const bearerToken = extractBearerToken(req.headers.authorization);
    const cookieToken = req.cookies?.accessToken || "";
    const candidates = [bearerToken, cookieToken].filter(Boolean);

    if (candidates.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Access token not found",
      });
    }

    let decoded = null;
    for (const token of candidates) {
      try {
        decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        break;
      } catch {
        // Try next token source
      }
    }

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid access token",
      });
    }

    const employee = await Employee.findById(decoded.empId).select(
      "-password -refreshToken -refreshTokens",
    );

    if (!employee) {
      return res.status(401).json({
        success: false,
        message: "Employee not found",
      });
    }

    if (employee.status === "inactive") {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive. Please contact your administrator.",
      });
    }

    req.employee = employee;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid access token",
    });
  }
};

module.exports = authMiddleware;
