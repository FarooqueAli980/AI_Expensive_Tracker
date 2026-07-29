const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createBudget,
} = require("../controllers/budget.controller");

router.post("/", protect, createBudget);

module.exports = router;