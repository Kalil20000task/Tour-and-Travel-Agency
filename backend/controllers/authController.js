const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { signToken } = require("../middleware/auth");
const { HttpError, asyncHandler, isEmail } = require("../utils/validate");

// POST /api/auth/login  { email, password }
exports.login = asyncHandler(async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  if (!isEmail(email) || !password) throw new HttpError(400, "Email and password are required");
  const user = await User.findOne({ email }).select("+password");
  // same message for unknown email and wrong password (no account enumeration)
  if (!user || user.status !== "active" || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, "Invalid email or password");
  }
  await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });
  const safe = await User.findById(user._id);
  res.json({ success: true, token: signToken(user), user: safe });
});

// GET /api/auth/me
exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

// PUT /api/auth/password  { currentPassword, newPassword }
exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!newPassword || String(newPassword).length < 8) throw new HttpError(400, "New password must be at least 8 characters");
  const user = await User.findById(req.user._id).select("+password");
  if (!user || !(await bcrypt.compare(String(currentPassword || ""), user.password))) {
    throw new HttpError(400, "Current password is incorrect");
  }
  await User.findByIdAndUpdate(user._id, { password: await bcrypt.hash(String(newPassword), 12) });
  res.json({ success: true, message: "Password changed" });
});
