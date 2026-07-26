const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// Register User
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Validation
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists.",
      });
    }

    // Create user
    const user = await User.create({
  fullName,
  email,
  password,
});

const token = generateToken(user._id);
    res.status(201).json({
      success: true,
      message: "User registered successfully.",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
  console.error("================ ERROR ================");
  console.error(error);
  console.error("=======================================");

  return res.status(201).json({
  success: true,
  message: "User registered successfully.",
  token,
  data: {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  },
});

  }
};

module.exports = {
  registerUser,
};