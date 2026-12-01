const express = require("express");
const c = require("../controllers/packageController");
const { protect, requireRole, optionalAuth } = require("../middleware/auth");

const router = express.Router();
router.get("/", optionalAuth, c.getPackages);                        // public: active only; staff: all
router.get("/:id", optionalAuth, c.getPackage);                      // by id or slug
router.post("/", protect, c.addPackage);
router.put("/:id", protect, c.updatePackage);
router.delete("/:id", protect, requireRole("admin"), c.deletePackage);
module.exports = router;
