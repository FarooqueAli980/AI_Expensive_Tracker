const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");
const expenseRoutes = require("./routes/expense.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const incomeRoutes = require("./routes/income.routes");
const budgetRoutes = require("./routes/budget.routes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use("/api/expenses", expenseRoutes);
app.use("/api/auth", authRoutes);
const savingGoalRoutes = require("./routes/savingGoal.routes");

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Expense Tracker API Running 🚀",
  });
});
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/income", incomeRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/saving-goals", savingGoalRoutes);
module.exports = app;