const express = require("express");
const {
  createTaskController,
  getAllTasksController,
  singleTaskController,
  updateTaskStatusController,
  deleteTaskController,
  assignTaskController,
  kanbanController,
  analyticsController,
} = require("../controllers/tasks.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createTaskController,
);

router.get("/kanban", authMiddleware, kanbanController);
router.get("/analytics", authMiddleware, analyticsController);

router.get("/", authMiddleware, getAllTasksController);
router.get("/:taskId", authMiddleware, singleTaskController);
router.patch("/status/:taskId", authMiddleware, updateTaskStatusController);
router.delete(
  "/delete/:taskId",
  authMiddleware,
  roleMiddleware("admin"),
  deleteTaskController,
);
router.patch(
  "/assign/:taskId",
  authMiddleware,
  roleMiddleware("admin"),
  assignTaskController,
);

module.exports = router;
