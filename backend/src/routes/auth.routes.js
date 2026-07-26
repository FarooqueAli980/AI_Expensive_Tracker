const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth.middleware");

const {
  registerUser,
  loginUser,
   getProfile,
    updateProfile,
    changePassword,
} = require("../controllers/auth.controller");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/change-password", protect, changePassword);

module.exports = router;