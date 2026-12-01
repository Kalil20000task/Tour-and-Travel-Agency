const Inquiry = require("../models/Inquiry");
const { pick, isEmail, isId, HttpError, asyncHandler } = require("../utils/validate");

// POST /api/inquiries   (public contact form)
exports.createInquiry = asyncHandler(async (req, res) => {
  const b = pick(req.body, ["name", "email", "phone", "subject", "message"]);
  if (!b.name || !String(b.name).trim()) throw new HttpError(400, "Name is required");
  if (!isEmail(b.email)) throw new HttpError(400, "A valid email is required");
  if (!b.message || String(b.message).trim().length < 5) throw new HttpError(400, "Please write a message");
  const inquiry = await Inquiry.create(b);
  res.status(201).json({ success: true, data: { _id: inquiry._id } });
});

// GET /api/inquiries?status=   (staff)
exports.getInquiries = asyncHandler(async (req, res) => {
  const query = ["open", "closed"].includes(req.query.status) ? { status: req.query.status } : {};
  res.json({ success: true, data: await Inquiry.find(query).sort({ createdAt: -1 }) });
});

// PUT /api/inquiries/:id  { status?, priority?, reply? }   (staff)
exports.updateInquiry = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const u = pick(req.body, ["status", "priority", "reply"]);
  if (u.status !== undefined && !["open", "closed"].includes(u.status)) throw new HttpError(400, "Invalid status");
  if (u.priority !== undefined && !["low", "medium", "high"].includes(u.priority)) throw new HttpError(400, "Invalid priority");
  if (u.reply !== undefined) u.repliedAt = new Date();
  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, u, { new: true, runValidators: true });
  if (!inquiry) throw new HttpError(404, "Inquiry not found");
  res.json({ success: true, data: inquiry });
});

// DELETE /api/inquiries/:id   (admin)
exports.deleteInquiry = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  if (!(await Inquiry.findByIdAndDelete(req.params.id))) throw new HttpError(404, "Inquiry not found");
  res.json({ success: true, message: "Inquiry deleted" });
});
