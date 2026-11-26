// const express = require("express");
// const Session = require("../models/Session");
// const authMiddleware = require("../middleware/authMiddleware");

// const router = express.Router();
// const ATTENDANCE_DURATION = 10 * 60 * 1000; // 10 minutes

// // =======================
// // START ATTENDANCE SESSION
// // =======================
// router.post("/start", authMiddleware, async (req, res) => {
//   try {
//     if (req.user.role !== "teacher") {
//       return res.status(403).json({ message: "Access denied" });
//     }

//     const now = new Date();

//     // Force close ALL expired sessions (global cleanup)
//     await Session.updateMany(
//       { isActive: true, attendanceEnd: { $lt: now } },
//       { isActive: false }
//     );

//     // Close any previous active session of this teacher
//     await Session.updateMany(
//       { teacherId: req.user.id, isActive: true },
//       { isActive: false }
//     );

//     const session = await Session.create({
//       sessionId: Math.random().toString(36).substring(2, 8),
//       teacherId: req.user.id,
//       startTime: now,
//       attendanceStart: now,
//       attendanceEnd: new Date(now.getTime() + ATTENDANCE_DURATION),
//       isActive: true
//     });

//     res.json(session);
//   } catch (error) {
//     console.error("Start session error:", error.message);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // =======================
// // GET ACTIVE SESSION
// // =======================
// router.get("/active", authMiddleware, async (req, res) => {
//   try {
//     if (req.user.role !== "teacher") {
//       return res.status(403).json({ message: "Access denied" });
//     }

//     const now = new Date();

//     // Force close expired sessions
//     await Session.updateMany(
//       { isActive: true, attendanceEnd: { $lt: now } },
//       { isActive: false }
//     );

//     const session = await Session.findOne({
//       teacherId: req.user.id,
//       isActive: true
//     });

//     res.json({ session: session || null });
//   } catch (error) {
//     console.error("Get active session error:", error.message);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;


// const express = require("express");
// const Session = require("../models/Session");
// const authMiddleware = require("../middleware/authMiddleware");
// const allowRoles = require("../middleware/allowRoles");

// const router = express.Router();
// const ATTENDANCE_DURATION = 10 * 60 * 1000; // 10 minutes

// // =======================
// // START ATTENDANCE SESSION
// // =======================
// router.post(
//   "/start",
//   authMiddleware,
//   allowRoles("teacher"),
//   async (req, res) => {
//     try {
//       const now = new Date();

//       // Close expired sessions
//       await Session.updateMany(
//         { isActive: true, attendanceEnd: { $lt: now } },
//         { isActive: false }
//       );

//       // Close previous sessions by same teacher
//       await Session.updateMany(
//         { teacherId: req.user.id, isActive: true },
//         { isActive: false }
//       );

//       const session = await Session.create({
//         sessionId: Math.random().toString(36).substring(2, 8),
//         teacherId: req.user.id,
//         startTime: now,
//         attendanceStart: now,
//         attendanceEnd: new Date(now.getTime() + ATTENDANCE_DURATION),
//         isActive: true
//       });

//       res.json(session);
//     } catch (error) {
//       console.error("Start session error:", error.message);
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );

// // =======================
// // GET ACTIVE SESSION
// // =======================
// router.get(
//   "/active",
//   authMiddleware,
//   allowRoles("teacher"),
//   async (req, res) => {
//     try {
//       const now = new Date();

//       await Session.updateMany(
//         { isActive: true, attendanceEnd: { $lt: now } },
//         { isActive: false }
//       );

//       const session = await Session.findOne({
//         teacherId: req.user.id,
//         isActive: true
//       });

//       res.json({ session: session || null });
//     } catch (error) {
//       console.error("Get active session error:", error.message);
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );

// module.exports = router;
const express = require("express");
const Session = require("../models/Session");
const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/allowRoles");
const logAudit = require("../utils/auditLogger");

const router = express.Router();
const ATTENDANCE_DURATION = 10 * 60 * 1000; // 10 minutes

// =======================
// START ATTENDANCE SESSION
// =======================
router.post(
  "/start",
  authMiddleware,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      const now = new Date();

      // Close expired sessions
      await Session.updateMany(
        { isActive: true, attendanceEnd: { $lt: now } },
        { isActive: false }
      );

      // Close previous active sessions by same teacher
      await Session.updateMany(
        { teacherId: req.user.id, isActive: true },
        { isActive: false }
      );

      const session = await Session.create({
        sessionId: Math.random().toString(36).substring(2, 8),
        teacherId: req.user.id,
        startTime: now,               // ✅ FIXED (IMPORTANT)
        attendanceStart: now,
        attendanceEnd: new Date(now.getTime() + ATTENDANCE_DURATION),
        isActive: true
      });

      // 🔒 Audit log (non-blocking)
      logAudit({
        action: "SESSION_STARTED",
        user: req.user,
        sessionId: session.sessionId
      }).catch(() => {});

      res.json(session);
    } catch (error) {
      console.error("Start session error:", error.message);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// =======================
// GET ACTIVE SESSION
// =======================
router.get(
  "/active",
  authMiddleware,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      const now = new Date();

      await Session.updateMany(
        { isActive: true, attendanceEnd: { $lt: now } },
        { isActive: false }
      );

      const session = await Session.findOne({
        teacherId: req.user.id,
        isActive: true
      });

      res.json({ session: session || null });
    } catch (error) {
      console.error("Get active session error:", error.message);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
