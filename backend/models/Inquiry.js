const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    subject: { type: String, trim: true },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    reply: { type: String, trim: true }, // last reply written by staff
    repliedAt: { type: Date },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

module.exports = mongoose.model("Inquiry", inquirySchema);
