const {
  registerService,
  loginService,
  accessTokenService,
  logoutService,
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

const registerController = asyncHandler(async (req, res) => {
  const { employee, accessToken, refreshToken } = await registerService(
    req.body
  );

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res
    .status(201)
    .json(new ApiResponse(201, "Employee registered successfully", employee));
});

const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { employee, accessToken, refreshToken } = await loginService(
    email,
    password
  );

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res.status(200).json(new ApiResponse(200, "Employee loggedIn", employee));
});

const getAccessTokenController = asyncHandler(async (req, res) => {
  let refreshToken = req.cookies.refreshToken;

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

module.exports = {
  registerController,
  loginController,
  getAccessTokenController,
  logoutController,
};
