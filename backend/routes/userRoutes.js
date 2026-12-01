const express = require("express");
const c = require("../controllers/userController");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();
router.use(protect, requireRole("admin"));
router.get("/", c.getUsers);
router.post("/", c.createUser);
router.put("/:id", c.updateUser);
router.delete("/:id", c.deleteUser);
module.exports = router;
