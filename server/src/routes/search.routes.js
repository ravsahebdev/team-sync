const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { globalSearchController } = require("../controllers/search.controller");

const router = express.Router();

router.get("/", authMiddleware, globalSearchController);

module.exports = router;
