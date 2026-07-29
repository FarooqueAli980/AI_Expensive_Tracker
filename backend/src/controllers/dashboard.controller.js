const Expense = require("../models/Expense");
const Income = require("../models/Income");
const Budget = require("../models/Budget");
const SavingGoal = require("../models/SavingGoal");

// Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Total Income
    const totalIncome = await Income.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    // Total Expense
    const totalExpense = await Expense.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    // Total Budget
    const totalBudget = await Budget.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    // Active Saving Goals
    const activeSavingGoals = await SavingGoal.countDocuments({
      user: userId,
      status: "Active",
    });

    // Recent Expenses
    const recentExpenses = await Expense.find({
      user: userId,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    // Recent Income
    const recentIncome = await Income.find({
      user: userId,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    // Category Wise Expense
    const categoryWiseExpense = await Expense.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: "$category",
          total: {
            $sum: "$amount",
          },
        },
      },
      {
        $sort: {
          total: -1,
        },
      },
    ]);

    // Monthly Expense Trend
    const monthlyExpense = await Expense.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: {
            year: {
              $year: "$expenseDate",
            },
            month: {
              $month: "$expenseDate",
            },
          },
          total: {
            $sum: "$amount",
          },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    // Highest Expense
    const highestExpense = await Expense.findOne({
      user: userId,
    }).sort({
      amount: -1,
    });

    // Lowest Expense
    const lowestExpense = await Expense.findOne({
      user: userId,
    }).sort({
      amount: 1,
    });

    const income = totalIncome.length ? totalIncome[0].total : 0;
    const expense = totalExpense.length ? totalExpense[0].total : 0;
    const budget = totalBudget.length ? totalBudget[0].total : 0;

    const currentBalance = income - expense;

    const budgetUsed =
      budget > 0 ? Number(((expense / budget) * 100).toFixed(2)) : 0;

    res.status(200).json({
      success: true,
      data: {
        totalIncome: income,
        totalExpense: expense,
        currentBalance,
        totalBudget: budget,
        budgetUsed,
        activeSavingGoals,
        recentExpenses,
        recentIncome,
        categoryWiseExpense,
        monthlyExpense,
        highestExpense,
        lowestExpense,
      },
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
  getDashboardStats,
};