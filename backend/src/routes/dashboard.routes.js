const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  getDashboardStats,
//   categoryWiseExpense,
//   monthlyExpense,
//   highestExpense,
} = require("../controllers/dashboard.controller");

router.get("/", protect, getDashboardStats);
// router.get("/category-wise-expense", protect, categoryWiseExpense);
// router.get("/monthly-expense", protect, monthlyExpense);
// router.get("/highest-expense", protect, highestExpense);
// router.get("/lowest-expense", protect, lowestExpense);

module.exports = router;