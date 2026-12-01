const Booking = require("../models/Booking");
const Package = require("../models/Package");
const { pick, isEmail, isPhone, isId, toDate, HttpError, asyncHandler } = require("../utils/validate");

const STATUSES = ["pending", "confirmed", "cancelled"];
const PAYMENTS = ["unpaid", "deposit", "paid"];

// POST /api/bookings  (public booking form)
exports.createBooking = asyncHandler(async (req, res) => {
  const b = pick(req.body, ["travelType", "destination", "departureDate", "returnDate", "travelers",
    "firstName", "lastName", "email", "phone", "specialRequests", "packageId"]);
  const errors = [];
  if (!b.firstName || !String(b.firstName).trim()) errors.push("first name is required");
  if (!b.lastName || !String(b.lastName).trim()) errors.push("last name is required");
  if (!isEmail(b.email)) errors.push("a valid email is required");
  if (!isPhone(b.phone)) errors.push("a valid phone number is required");
  const travelers = b.travelers === undefined || b.travelers === "" ? 1 : Number(b.travelers);
  if (!Number.isInteger(travelers) || travelers < 1 || travelers > 50) errors.push("travelers must be between 1 and 50");
  const dep = toDate(b.departureDate);
  const ret = toDate(b.returnDate);
  if (dep === null || ret === null) errors.push("invalid date");
  if (dep && ret && ret < dep) errors.push("return date must be after departure date");
  if (dep && dep < new Date(new Date().toDateString())) errors.push("departure date cannot be in the past");
  if (errors.length) throw new HttpError(400, `Please check the form: ${errors.join(", ")}`);

  const data = {
    ...b,
    travelers,
    departureDate: dep,
    returnDate: ret,
    customerName: `${String(b.firstName).trim()} ${String(b.lastName).trim()}`,
  };
  // price is always computed on the server from the package, never taken from the request
  if (b.packageId && isId(b.packageId)) {
    const pkg = await Package.findById(b.packageId);
    if (pkg && pkg.status === "active") {
      data.package = pkg.title;
      data.destination = data.destination || pkg.destination;
      data.totalAmount = pkg.price * travelers;
      await Package.findByIdAndUpdate(pkg._id, { $inc: { bookings: 1 } });
    } else {
      delete data.packageId;
    }
  } else {
    delete data.packageId;
  }
  const booking = await Booking.create(data);
  res.status(201).json({ success: true, data: { _id: booking._id, status: booking.status } });
});

// GET /api/bookings?status=&paymentStatus=&search=   (staff)
exports.getBookings = asyncHandler(async (req, res) => {
  const { status, paymentStatus, search } = req.query;
  const query = {};
  if (STATUSES.includes(status)) query.status = status;
  if (PAYMENTS.includes(paymentStatus)) query.paymentStatus = paymentStatus;
  if (typeof search === "string" && search.trim()) {
    const rx = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    query.$or = [{ customerName: rx }, { email: rx }, { phone: rx }, { package: rx }, { destination: rx }];
  }
  const bookings = await Booking.find(query).sort({ createdAt: -1 });
  res.json({ success: true, data: bookings });
});

// GET /api/bookings/:id   (staff)
exports.getBooking = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new HttpError(404, "Booking not found");
  res.json({ success: true, data: booking });
});

// PUT /api/bookings/:id   (staff)
exports.updateBooking = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const u = pick(req.body, ["status", "paymentStatus", "notes", "totalAmount", "travelers", "departureDate",
    "returnDate", "phone", "email", "customerName", "destination", "package"]);
  if (u.status !== undefined && !STATUSES.includes(u.status)) throw new HttpError(400, "Invalid status");
  if (u.paymentStatus !== undefined && !PAYMENTS.includes(u.paymentStatus)) throw new HttpError(400, "Invalid payment status");
  if (u.email !== undefined && !isEmail(u.email)) throw new HttpError(400, "Invalid email");
  if (u.totalAmount !== undefined && !(Number(u.totalAmount) >= 0)) throw new HttpError(400, "Invalid amount");
  for (const k of ["departureDate", "returnDate"]) {
    if (u[k] !== undefined) {
      const d = toDate(u[k]);
      if (d === null) throw new HttpError(400, `Invalid ${k}`);
      u[k] = d;
    }
  }
  const booking = await Booking.findByIdAndUpdate(req.params.id, u, { new: true, runValidators: true });
  if (!booking) throw new HttpError(404, "Booking not found");
  res.json({ success: true, data: booking });
});

// DELETE /api/bookings/:id   (admin only)
exports.deleteBooking = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const booking = await Booking.findByIdAndDelete(req.params.id);
  if (!booking) throw new HttpError(404, "Booking not found");
  res.json({ success: true, message: "Booking deleted" });
});
