const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { pick, isEmail, isId, HttpError, asyncHandler } = require("../utils/validate");

// Team accounts are created by an admin (there is no public sign-up for the back office).

// GET /api/users   (admin)
exports.getUsers = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await User.find({}).sort({ createdAt: 1 }) });
});

// POST /api/users  { name, email, password, role }   (admin)
exports.createUser = asyncHandler(async (req, res) => {
  const b = pick(req.body, ["name", "email", "phone", "password", "role", "status"]);
  if (!b.name || !String(b.name).trim()) throw new HttpError(400, "Name is required");
  if (!isEmail(b.email)) throw new HttpError(400, "A valid email is required");
  if (!b.password || String(b.password).length < 8) throw new HttpError(400, "Password must be at least 8 characters");
  if (b.role !== undefined && !["admin", "staff"].includes(b.role)) throw new HttpError(400, "Invalid role");
  const email = String(b.email).trim().toLowerCase();
  if (await User.findOne({ email })) throw new HttpError(409, "A user with this email already exists");
  const user = await User.create({ ...b, email, password: await bcrypt.hash(String(b.password), 12) });
  res.status(201).json({ success: true, data: await User.findById(user._id) });
});

// PUT /api/users/:id  { name?, role?, status?, password? }   (admin)
exports.updateUser = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const u = pick(req.body, ["name", "phone", "role", "status", "password"]);
  if (u.role !== undefined && !["admin", "staff"].includes(u.role)) throw new HttpError(400, "Invalid role");
  if (u.status !== undefined && !["active", "inactive"].includes(u.status)) throw new HttpError(400, "Invalid status");
  const isSelf = String(req.user._id) === String(req.params.id);
  if (isSelf && (u.role === "staff" || u.status === "inactive")) {
    throw new HttpError(400, "You can't remove your own admin access");
  }
  if (u.password !== undefined) {
    if (String(u.password).length < 8) throw new HttpError(400, "Password must be at least 8 characters");
    u.password = await bcrypt.hash(String(u.password), 12);
  }
  const user = await User.findByIdAndUpdate(req.params.id, u, { new: true, runValidators: true });
  if (!user) throw new HttpError(404, "User not found");
  res.json({ success: true, data: user });
});

// DELETE /api/users/:id   (admin)
exports.deleteUser = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  if (String(req.user._id) === String(req.params.id)) throw new HttpError(400, "You can't delete your own account");
  if (!(await User.findByIdAndDelete(req.params.id))) throw new HttpError(404, "User not found");
  res.json({ success: true, message: "User deleted" });
});
