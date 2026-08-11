import bcrypt from "bcryptjs";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import Admin from "../models/Admin.js";
import generateToken from "../utils/generateToken.js";
import { isValidEmail } from "../utils/validators.js";

// @desc    Login admin
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !isValidEmail(email)) {
    throw new ApiError(400, "A valid email is required.");
  }
  if (!password) {
    throw new ApiError(400, "Password is required.");
  }

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() });

  // Intentionally generic — never reveal whether the email or the
  // password was the incorrect part.
  if (!admin) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = generateToken(admin._id);

  res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
    },
  });
});

// @desc    Get currently authenticated admin
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Admin fetched",
    admin: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
  });
});
