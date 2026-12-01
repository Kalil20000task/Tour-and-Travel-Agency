/* eslint-disable no-unused-vars */
function notFound(req, _res, next) {
  const err = new Error(`Not found: ${req.method} ${req.originalUrl}`);
  err.status = 404;
  next(err);
}

function errorHandler(err, _req, res, _next) {
  let status = err.status || 500;
  let message = err.message || "Server error";
  if (err.name === "ValidationError") status = 400;
  if (err.name === "CastError") { status = 400; message = "Invalid id"; }
  if (err.code === 11000) { status = 409; message = "This value already exists"; }
  if (status >= 500) {
    console.error(err);
    if (process.env.NODE_ENV === "production") message = "Server error";
  }
  res.status(status).json({ success: false, error: message });
}

module.exports = { notFound, errorHandler };
