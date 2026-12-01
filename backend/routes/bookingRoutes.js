const express = require("express");
const c = require("../controllers/bookingController");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();
router.post("/", c.createBooking);                                   // public booking form
router.get("/", protect, c.getBookings);                             // staff + admin
router.get("/:id", protect, c.getBooking);
router.put("/:id", protect, c.updateBooking);
router.delete("/:id", protect, requireRole("admin"), c.deleteBooking);
module.exports = router;
