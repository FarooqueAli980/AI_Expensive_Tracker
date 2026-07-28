const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");
const {
  addExpense,
  getAllExpenses,
  getExpenseById,
} = require("../controllers/expense.controller");

// Add Expense
router.post("/", protect, addExpense);
router.get("/", protect, getAllExpenses);
router.get("/:id", protect, getExpenseById);

module.exports = router;