const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");
const {
  addExpense,
  getAllExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
} = require("../controllers/expense.controller");

// Add Expense
router.post("/", protect, addExpense);
router.get("/", protect, getAllExpenses);
router.get("/:id", protect, getExpenseById);
router.put("/:id", protect, updateExpense);
router.delete("/:id", protect, deleteExpense);

module.exports = router;