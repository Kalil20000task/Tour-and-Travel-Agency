// In-memory replacements for the Mongoose models (see fakeModel.js), wired in with jest.mock().
const { makeModel } = require("./fakeModel");

const models = {
  User: makeModel("User", { defaults: { role: "staff", status: "active" }, hidden: ["password"] }),
  Booking: makeModel("Booking", { defaults: { status: "pending", paymentStatus: "unpaid", totalAmount: 0, travelers: 1 } }),
  Package: makeModel("Package", { defaults: { status: "active", bookings: 0 } }),
  Inquiry: makeModel("Inquiry", { defaults: { status: "open", priority: "medium" } }),
};

function reset() {
  for (const m of Object.values(models)) m._store.clear();
}

module.exports = { reset, models };
