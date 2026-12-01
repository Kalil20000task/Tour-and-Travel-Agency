/**
 * Seed data.
 *   npm run seed            create the admin account (if no users) and the tour packages (if none)
 *   npm run seed -- --reset-packages   replace all packages with data/packages.json
 */
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Package = require("../models/Package");
const packages = require("../data/packages.json");

async function ensureAdmin() {
  if ((await User.countDocuments({})) > 0) return;
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || password.length < 8) {
    console.warn("No users yet: set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in backend/.env to create the admin account.");
    return;
  }
  await User.create({ name: process.env.ADMIN_NAME || "Administrator", email, role: "admin",
    password: await bcrypt.hash(password, 12) });
  console.log(`Admin account created: ${email}`);
}

async function seedPackages({ reset = false } = {}) {
  if (reset) {
    for (const p of await Package.find({})) await Package.findByIdAndDelete(p._id);
  } else if ((await Package.countDocuments({})) > 0) {
    return;
  }
  for (const p of packages) await Package.create(p);
  console.log(`Loaded ${packages.length} tour packages`);
}

module.exports = { ensureAdmin, seedPackages };

if (require.main === module) {
  require("dotenv").config();
  const mongoose = require("mongoose");
  const connectDB = require("../config/db");
  (async () => {
    await connectDB();
    await ensureAdmin();
    await seedPackages({ reset: process.argv.includes("--reset-packages") });
    await mongoose.disconnect();
  })();
}
