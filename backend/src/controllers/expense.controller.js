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
// Get All Expenses (Search + Filter + Pagination)
const getAllExpenses = async (req, res) => {
  try {
    const {
      search,
      category,
      page = 1,
      limit = 10,
      sort = "createdAt",
      order = "desc",
      startDate,
      endDate,
    } = req.query;

    const query = {
      user: req.user._id,
    };

    // Search by title
    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by date
    if (startDate || endDate) {
      query.expenseDate = {};

      if (startDate) {
        query.expenseDate.$gte = new Date(startDate);
      }

      if (endDate) {
        query.expenseDate.$lte = new Date(endDate);
      }
    }

    const expenses = await Expense.find(query)
      .sort({
        [sort]: order === "asc" ? 1 : -1,
      })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Expense.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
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
// Update Expense
const updateExpense = async (req, res) => {
  try {
    const mongoose = require("mongoose");

    // Check valid ObjectId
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

    expense.title = title ?? expense.title;
    expense.amount = amount ?? expense.amount;
    expense.category = category ?? expense.category;
    expense.paymentMethod = paymentMethod ?? expense.paymentMethod;
    expense.expenseDate = expenseDate ?? expense.expenseDate;
    expense.note = note ?? expense.note;
    expense.receiptImage = receiptImage ?? expense.receiptImage;
    expense.location = location ?? expense.location;
    expense.tags = tags ?? expense.tags;
    expense.isRecurring = isRecurring ?? expense.isRecurring;
    expense.recurringType = recurringType ?? expense.recurringType;

    await expense.save();

    res.status(200).json({
      success: true,
      message: "Expense updated successfully.",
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
// Delete Expense


const deleteExpense = async (req, res) => {
  try {
    // Check ObjectId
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

    await Expense.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully.",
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
  updateExpense,
  deleteExpense,
};