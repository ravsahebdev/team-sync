let jwt = require("jsonwebtoken");

const generateAccessToken = (empId) => {
  return jwt.sign({ empId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "12h",
  });
};

const generateRefreshToken = (empId) => {
  return jwt.sign({ empId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "30d",
  });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
