const Booking = require("../models/Booking");
const Inquiry = require("../models/Inquiry");
const Package = require("../models/Package");
const { asyncHandler } = require("../utils/validate");

// GET /api/stats   (staff) - numbers for the admin dashboard
exports.getStats = asyncHandler(async (_req, res) => {
  const [bookings, inquiries, packages] = await Promise.all([
    Booking.find({}).sort({ createdAt: -1 }),
    Inquiry.find({}).sort({ createdAt: -1 }),
    Package.find({}).sort({ createdAt: 1 }),
  ]);
  const count = (arr, k, v) => arr.filter((x) => x[k] === v).length;
  const revenue = bookings.filter((b) => b.status === "confirmed").reduce((s, b) => s + (b.totalAmount || 0), 0);
  const pipeline = bookings.filter((b) => b.status === "pending").reduce((s, b) => s + (b.totalAmount || 0), 0);

  // bookings per month, last 6 months
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const inMonth = bookings.filter((b) => b.createdAt && new Date(b.createdAt).toISOString().slice(0, 7) === key);
    months.push({ month: d.toLocaleString("en", { month: "short" }), bookings: inMonth.length,
      revenue: inMonth.filter((b) => b.status === "confirmed").reduce((s, b) => s + (b.totalAmount || 0), 0) });
  }

  const topPackages = packages
    .map((p) => ({ title: p.title, bookings: p.bookings || 0, price: p.price }))
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 5);

  res.json({
    success: true,
    data: {
      bookings: { total: bookings.length, pending: count(bookings, "status", "pending"),
        confirmed: count(bookings, "status", "confirmed"), cancelled: count(bookings, "status", "cancelled") },
      revenue: { confirmed: revenue, pending: pipeline },
      inquiries: { total: inquiries.length, open: count(inquiries, "status", "open") },
      packages: { total: packages.length, active: count(packages, "status", "active") },
      months,
      topPackages,
      recentBookings: bookings.slice(0, 5),
      recentInquiries: inquiries.slice(0, 5),
    },
  });
});
