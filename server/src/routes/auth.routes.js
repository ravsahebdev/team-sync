const express = require("express");
const {
  loginController,
  demoLoginController,
  getAccessTokenController,
  logoutController,
  changePasswordController,
  getPreferencesController,
  updatePreferencesController,
} = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/me", authMiddleware, (req, res) => {
  return res.status(200).json({
    message: "loggedIn user",
    user: req.employee,
  });
});

router.get("/get-accessToken", getAccessTokenController);

router.post("/login", loginController);

router.post("/demo-login", demoLoginController);

router.post("/logout", logoutController);

router.patch("/change-password", authMiddleware, changePasswordController);

router.get("/preferences", authMiddleware, getPreferencesController);

router.patch("/preferences", authMiddleware, updatePreferencesController);

module.exports = router;
