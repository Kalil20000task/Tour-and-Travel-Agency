const express = require("express");
const rateLimit = require("express-rate-limit");
const { login, me, changePassword } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();
// slow down password guessing: 10 attempts per 15 minutes per IP
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false,
  message: { success: false, error: "Too many login attempts - try again in a few minutes" } });

router.post("/login", loginLimiter, login);
router.get("/me", protect, me);
router.put("/password", protect, changePassword);

module.exports = router;
