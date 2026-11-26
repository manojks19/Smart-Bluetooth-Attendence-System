const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/allowRoles");
const logAudit = require("../utils/auditLogger");

const router = express.Router();

// =======================
// TEACHER CREATES STUDENT
// =======================
router.post(
  "/create-student",
  authMiddleware,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res
          .status(400)
          .json({ message: "All fields are required" });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res
          .status(400)
          .json({ message: "Student already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const student = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "student"
      });

      await logAudit({
        action: "STUDENT_CREATED",
        user: req.user,
        metadata: { studentEmail: email }
      });

      res.json({
        message: "Student created successfully",
        student: {
          id: student._id,
          name: student.name,
          email: student.email
        }
      });
    } catch (error) {
      console.error("Create student error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
