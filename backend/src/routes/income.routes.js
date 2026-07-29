const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  addIncome,
   getAllIncome,
} = require("../controllers/income.controller");

router.post("/", protect, addIncome);
router.get("/", protect, getAllIncome);

module.exports = router;