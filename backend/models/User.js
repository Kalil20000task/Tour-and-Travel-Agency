const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false }, // bcrypt hash, never returned by default
    phone: { type: String, trim: true },
    role: { type: String, enum: ["admin", "staff"], default: "staff" },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    lastLogin: { type: Date },
  },
  { timestamps: true, toJSON: { virtuals: true, transform: (_doc, ret) => { delete ret.password; delete ret.__v; return ret; } } }
);

module.exports = mongoose.model("User", userSchema);
