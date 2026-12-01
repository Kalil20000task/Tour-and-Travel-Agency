const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { HttpError, asyncHandler } = require("../utils/validate");

function jwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") throw new Error("JWT_SECRET must be set in production");
  return "dev-only-secret-change-me";
}

function signToken(user) {
  return jwt.sign({ sub: String(user._id), role: user.role }, jwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "8h",
  });
}

/** Requires a valid "Authorization: Bearer <token>" header from an active user. */
const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new HttpError(401, "Not signed in");
  let payload;
  try {
    payload = jwt.verify(token, jwtSecret());
  } catch {
    throw new HttpError(401, "Session expired - please sign in again");
  }
  const user = await User.findById(payload.sub);
  if (!user || user.status !== "active") throw new HttpError(401, "Account not found or disabled");
  req.user = user;
  next();
});

/** Use after protect: allow only the given roles. */
const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) return next(new HttpError(403, "You don't have permission to do this"));
  next();
};

module.exports = { protect, requireRole, signToken, jwtSecret };

/** Like protect, but never fails: sets req.user when a valid token is present (used by public GET routes). */
const optionalAuth = (req, res, next) => {
  if (!(req.headers.authorization || "").startsWith("Bearer ")) return next();
  protect(req, res, (err) => {
    if (err) req.user = undefined;
    next();
  });
};

module.exports.optionalAuth = optionalAuth;
