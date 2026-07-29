const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createSavingGoal,
} = require("../controllers/savingGoal.controller");

router.post("/", protect, createSavingGoal);

module.exports = router;