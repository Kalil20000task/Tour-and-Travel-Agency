const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // what the customer asked for
    travelType: { type: String, trim: true },
    destination: { type: String, trim: true },
    departureDate: { type: Date },
    returnDate: { type: Date },
    travelers: { type: Number, default: 1, min: 1, max: 50 },
    specialRequests: { type: String, trim: true, maxlength: 2000 },

    // customer
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    customerName: { type: String, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },

    // package (optional - custom trips have none)
    packageId: { type: String },
    package: { type: String },

    // managed by staff
    totalAmount: { type: Number, default: 0, min: 0 },
    status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
    paymentStatus: { type: String, enum: ["unpaid", "deposit", "paid"], default: "unpaid" },
    notes: { type: String, trim: true, maxlength: 2000 },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

module.exports = mongoose.model("Booking", bookingSchema);
