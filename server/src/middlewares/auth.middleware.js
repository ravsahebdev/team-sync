const jwt = require("jsonwebtoken");
const Employee = require("../models/employee.model");

const authMiddleware = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      return res.status(401).json({
        success: false,
        message: "Access token not found",
      });
    }

    const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);

    const employee = await Employee.findById(decoded.empId).select(
      "-password -refreshToken",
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
