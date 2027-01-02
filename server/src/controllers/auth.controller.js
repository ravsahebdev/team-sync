const {
  loginService,
  demoLoginService,
  accessTokenService,
  logoutService,
  changePasswordService,
  getPreferencesService,
  updatePreferencesService,
} = require("../services/auth.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const isProduction = process.env.NODE_ENV === "production";

const baseCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

const accessCookieOptions = {
  ...baseCookieOptions,
  maxAge: 30 * 60 * 1000,
};

const refreshCookieOptions = {
  ...baseCookieOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { employee, accessToken, refreshToken } = await loginService(
    email,
    password,
  );

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res.status(200).json(new ApiResponse(200, "Employee loggedIn", employee));
});

const demoLoginController = asyncHandler(async (req, res) => {
  const { role } = req.body || {};

  const { employee, accessToken, refreshToken } = await demoLoginService(role);

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res.status(200).json(new ApiResponse(200, "Demo session started", employee));
});

const getAccessTokenController = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  const { newAccessToken } = await accessTokenService(refreshToken);

  res.cookie("accessToken", newAccessToken, accessCookieOptions);

  res.status(200).json(new ApiResponse(200, "accessToken generated"));
});

const logoutController = asyncHandler(async (req, res) => {
  await logoutService(req.cookies.refreshToken);

  res.clearCookie("accessToken", baseCookieOptions);
  res.clearCookie("refreshToken", baseCookieOptions);

  res.status(200).json(new ApiResponse(200, "Employee loggedOut"));
});

const changePasswordController = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const { accessToken, refreshToken } = await changePasswordService(
    req.employee._id,
    currentPassword,
    newPassword,
  );

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res
    .status(200)
    .json(new ApiResponse(200, "Password updated successfully"));
});

const getPreferencesController = asyncHandler(async (req, res) => {
  const preferences = await getPreferencesService(req.employee._id);

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Notification preferences fetched successfully",
        preferences,
      ),
    );
});

const updatePreferencesController = asyncHandler(async (req, res) => {
  const preferences = await updatePreferencesService(
    req.employee._id,
    req.body,
  );

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Notification preferences updated successfully",
        preferences,
      ),
    );
});

module.exports = {
  loginController,
  demoLoginController,
  getAccessTokenController,
  logoutController,
  changePasswordController,
  getPreferencesController,
  updatePreferencesController,
};
