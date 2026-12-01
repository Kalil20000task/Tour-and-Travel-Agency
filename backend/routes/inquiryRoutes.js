const express = require("express");
const c = require("../controllers/inquiryController");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();
router.post("/", c.createInquiry);                                   // public contact form
router.get("/", protect, c.getInquiries);
router.put("/:id", protect, c.updateInquiry);
router.delete("/:id", protect, requireRole("admin"), c.deleteInquiry);
module.exports = router;
