const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { notFound, errorHandler } = require("./middleware/error");

const app = express();

app.use(helmet());
// only the website itself may call the API from a browser (comma-separated list in CLIENT_ORIGIN)
const origins = (process.env.CLIENT_ORIGIN || "http://localhost:3000").split(",").map((s) => s.trim());
app.use(cors({ origin: origins }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => res.json({ success: true, status: "ok" }));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/packages", require("./routes/packageRoutes"));
app.use("/api/inquiries", require("./routes/inquiryRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
