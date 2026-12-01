const mongoose = require("mongoose");

const itineraryDay = new mongoose.Schema(
  { day: Number, title: String, description: String },
  { _id: false }
);

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    destination: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true }, // "5 Days / 4 Nights"
    durationDays: { type: Number, min: 1 },
    category: { type: String, trim: true, default: "Wildlife" },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    maxGroup: { type: Number, min: 1, default: 10 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    reviews: { type: Number, min: 0, default: 0 },
    image: { type: String },
    images: [String],
    description: { type: String },
    features: [String],
    highlights: [String],
    itinerary: [itineraryDay],
    inclusions: [String],
    exclusions: [String],
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    bookings: { type: Number, default: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

module.exports = mongoose.model("Package", packageSchema);
