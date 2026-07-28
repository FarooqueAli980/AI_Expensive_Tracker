const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Expense title is required"],
      trim: true,
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: 0,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Food",
        "Transport",
        "Shopping",
        "Bills",
        "Health",
        "Education",
        "Entertainment",
        "Travel",
        "Investment",
        "Other",
      ],
    },

    paymentMethod: {
      type: String,
      enum: ["Cash", "Card", "Bank", "EasyPaisa", "JazzCash", "Other"],
      default: "Cash",
    },

    expenseDate: {
      type: Date,
      default: Date.now,
    },

    note: {
      type: String,
      trim: true,
      default: "",
    },

    receiptImage: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    tags: [
      {
        type: String,
      },
    ],

    isRecurring: {
      type: Boolean,
      default: false,
    },

    recurringType: {
      type: String,
      enum: ["daily", "weekly", "monthly", "yearly", ""],
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Expense", expenseSchema);