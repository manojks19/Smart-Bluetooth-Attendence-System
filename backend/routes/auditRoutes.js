const express = require("express");
const AuditLog = require("../models/AuditLog");
const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/allowRoles");

const router = express.Router();

// GET ALL AUDIT LOGS (Teacher = Admin)
router.get(
  "/",
  authMiddleware,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      const logs = await AuditLog.find()
        .populate("userId", "name email")
        .sort({ timestamp: -1 });

      res.json(logs);
    } catch (error) {
      console.error("Audit fetch error:", error.message);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
