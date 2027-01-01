const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const {
  createDepartmentController,
  getDepartmentsController,
  updateDepartmentController,
  deleteDepartmentController,
  assignEmployeesController,
  getDepartmentAnalyticsController,
} = require("../controllers/department.controller");

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createDepartmentController,
);

router.get("/", authMiddleware, getDepartmentsController);

router.patch(
  "/update/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateDepartmentController,
);

router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteDepartmentController,
);

router.patch(
  "/assign/:id",
  authMiddleware,
  roleMiddleware("admin"),
  assignEmployeesController,
);

router.get(
  "/analytics",
  authMiddleware,
  roleMiddleware("admin"),
  getDepartmentAnalyticsController,
);

module.exports = router;
