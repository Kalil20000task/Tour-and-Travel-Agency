const mongoose = require("mongoose");

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{6,20}$/;

/** Copy only the allowed keys that are present in `body`. */
function pick(body, keys) {
  const out = {};
  for (const k of keys) if (body && body[k] !== undefined) out[k] = body[k];
  return out;
}

function isEmail(v) {
  return typeof v === "string" && EMAIL.test(v.trim());
}

function isPhone(v) {
  return typeof v === "string" && PHONE.test(v.trim());
}

function isId(v) {
  return mongoose.isValidObjectId(v);
}

function toDate(v) {
  if (!v) return undefined;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** Wrap async route handlers so thrown errors reach the error middleware. */
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

module.exports = { pick, isEmail, isPhone, isId, toDate, HttpError, asyncHandler };
