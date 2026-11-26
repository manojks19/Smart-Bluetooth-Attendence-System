const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");
const Session = require("../models/Session");
const User = require("../models/User");
const AuditLog = require("../models/AuditLog");

const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/allowRoles");

router.get(
  "/overview",
  authMiddleware,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      // =========================
      // BASIC COUNTS
      // =========================
      const totalSessions = await Session.countDocuments();
      const totalStudents = await User.countDocuments({ role: "student" });

      const proxyAttempts = await AuditLog.countDocuments({
        action: "PROXY_ATTEMPT_BLOCKED"
      });

      // =========================
      // ATTENDANCE PER STUDENT
      // (includes 0 attendance students)
      // =========================
      const students = await User.find({ role: "student" }).lean();

      const attendanceCounts = await Attendance.aggregate([
        {
          $group: {
            _id: "$studentId",
            count: { $sum: 1 }
          }
        }
      ]);

      const attendanceMap = {};
      attendanceCounts.forEach(a => {
        attendanceMap[a._id.toString()] = a.count;
      });

      const attendanceByStudent = students.map(student => {
        const attended = attendanceMap[student._id.toString()] || 0;
        const percentage =
          totalSessions === 0
            ? 0
            : (attended / totalSessions) * 100;

        return {
          studentId: student._id,
          name: student.name,
          email: student.email,
          attendancePercentage: Number(percentage.toFixed(2))
        };
      });

      const atRiskStudents = attendanceByStudent.filter(
        s => s.attendancePercentage < 75
      );

      // =========================
      // SESSION-WISE ATTENDANCE
      // =========================
      const sessionWiseAttendance = await Attendance.aggregate([
        {
          $group: {
            _id: "$sessionId",
            presentCount: { $sum: 1 }
          }
        },
        {
          $lookup: {
            from: "sessions",
            localField: "_id",
            foreignField: "sessionId",
            as: "session"
          }
        },
        { $unwind: "$session" },
        {
          $project: {
            _id: 0,
            sessionId: "$_id",
            date: "$session.startTime",
            presentCount: 1,
            absentCount: {
              $subtract: [totalStudents, "$presentCount"]
            },
            attendancePercentage: {
              $multiply: [
                { $divide: ["$presentCount", totalStudents] },
                100
              ]
            }
          }
        },
        { $sort: { date: -1 } }
      ]);

      // =========================
      // RESPONSE
      // =========================
      res.json({
        totalSessions,
        proxyAttempts,
        attendanceByStudent,
        atRiskStudents,
        sessionWiseAttendance
      });
    } catch (err) {
      console.error("Analytics error:", err);
      res.status(500).json({ message: "Analytics failed" });
    }
  }
);

module.exports = router;
