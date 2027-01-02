const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const {
  checkInController,
  checkOutController,
  getMyAttendanceController,
  getTeamAttendanceController,
} = require("../controllers/attendance.controller");

const router = express.Router();

router.post("/check-in", authMiddleware, checkInController);
router.post("/check-out", authMiddleware, checkOutController);
router.get("/me", authMiddleware, getMyAttendanceController);
router.get(
  "/team",
  authMiddleware,
  roleMiddleware("admin"),
  getTeamAttendanceController,
);

module.exports = router;
