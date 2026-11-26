const mongoose = require("mongoose");

const SessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  startTime: {
    type: Date,
    required: true   // ✅ FIXED HERE
  },
  attendanceStart: {
    type: Date,
    required: true
  },
  attendanceEnd: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  }
});

// Index to help cleanup expired sessions
SessionSchema.index({ isActive: 1, attendanceEnd: 1 });

module.exports = mongoose.model("Session", SessionSchema);
