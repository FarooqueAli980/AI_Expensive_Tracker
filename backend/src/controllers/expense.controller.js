const Expense = require("../models/Expense");

// Add Expense
const addExpense = async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
      paymentMethod,
      expenseDate,
      note,
      receiptImage,
      location,
      tags,
      isRecurring,
      recurringType,
    } = req.body;

    // Validation
    if (!title || !amount || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, Amount and Category are required.",
      });
    }

    // Create Expense
    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
      paymentMethod,
      expenseDate,
      note,
      receiptImage,
      location,
      tags,
      isRecurring,
      recurringType,
    });

    res.status(201).json({
      success: true,
      message: "Expense added successfully.",
      data: expense,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Expenses
const getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Expense
const mongoose = require("mongoose");

// Get Single Expense
const getExpenseById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid expense ID.",
      });
    }

    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: expense,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  addExpense,
  getAllExpenses,
  getExpenseById,
};