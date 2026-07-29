const SavingGoal = require("../models/SavingGoal");

// Create Saving Goal
const createSavingGoal = async (req, res) => {
  try {
    const { title, targetAmount, targetDate } = req.body;

    if (!title || !targetAmount) {
      return res.status(400).json({
        success: false,
        message: "Title and Target Amount are required.",
      });
    }

    const goal = await SavingGoal.create({
      user: req.user._id,
      title,
      targetAmount,
      targetDate,
    });

    res.status(201).json({
      success: true,
      message: "Saving goal created successfully.",
      data: goal,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSavingGoal,
};