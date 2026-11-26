const express = require("express");
const Attendance = require("../models/Attendance");
const Session = require("../models/Session");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/allowRoles");
const generatePDF = require("../utils/generatePdf");
const logAudit = require("../utils/auditLogger");

const router = express.Router();

// =======================
// STUDENT MARKS ATTENDANCE
// =======================
router.post(
  "/mark",
  authMiddleware,
  allowRoles("student"),
  async (req, res) => {
    try {
      const { sessionId, deviceFingerprint } = req.body;
      const now = new Date();

      const session = await Session.findOne({
        sessionId,
        isActive: true,
        attendanceStart: { $lte: now },
        attendanceEnd: { $gte: now }
      });

      if (!session) {
        return res.status(400).json({ message: "Attendance window closed" });
      }

      // ❌ PROXY ATTEMPT
      const proxyAttempt = await Attendance.findOne({
        sessionId,
        deviceFingerprint,
        studentId: { $ne: req.user.id }
      });

      if (proxyAttempt) {
        await logAudit({
          action: "PROXY_ATTEMPT_BLOCKED",
          user: req.user,
          sessionId,
          metadata: { deviceFingerprint }
        });

        return res.status(403).json({ message: "Proxy attendance detected" });
      }

      // ❌ DUPLICATE
      const alreadyMarked = await Attendance.findOne({
        studentId: req.user.id,
        sessionId
      });

      if (alreadyMarked) {
        return res.status(400).json({ message: "Attendance already marked" });
      }

      await Attendance.create({
        studentId: req.user.id,
        sessionId,
        deviceFingerprint,
        timestamp: now,
        status: "present"
      });

      // ✅ SUCCESS LOG
      await logAudit({
        action: "ATTENDANCE_MARKED",
        user: req.user,
        sessionId
      });

      res.json({ message: "Attendance marked successfully" });
    } catch (error) {
      console.error("Attendance error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// =======================
// TEACHER DOWNLOADS PDF
// =======================
router.get(
  "/report/pdf/:sessionId",
  authMiddleware,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      const { sessionId } = req.params;

      console.log("PDF requested for session:", sessionId);

      const records = await Attendance.find({ sessionId })
        .populate("studentId", "name email");

      const allStudents = await User.find({ role: "student" })
        .select("name email");

      await logAudit({
        action: "ATTENDANCE_PDF_DOWNLOADED",
        user: req.user,
        sessionId
      });

      generatePDF(records, allStudents, res, sessionId);
    } catch (error) {
      console.error("PDF generation error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
