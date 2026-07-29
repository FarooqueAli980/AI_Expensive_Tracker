const Income = require("../models/Income");
const mongoose = require("mongoose");

// Add Income
const addIncome = async (req, res) => {
  try {
    const {
      title,
      amount,
      source,
      incomeDate,
      note,
      isRecurring,
      recurringType,
    } = req.body;

    if (!title || !amount || !source) {
      return res.status(400).json({
        success: false,
        message: "Title, Amount and Source are required.",
      });
    }

    const income = await Income.create({
      user: req.user._id,
      title,
      amount,
      source,
      incomeDate,
      note,
      isRecurring,
      recurringType,
    });

    res.status(201).json({
      success: true,
      message: "Income added successfully.",
      data: income,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Income
const getAllIncome = async (req, res) => {
  try {
    const income = await Income.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: income.length,
      data: income,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addIncome,
  getAllIncome,
};