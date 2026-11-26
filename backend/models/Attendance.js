// const mongoose = require("mongoose");

// const AttendanceSchema = new mongoose.Schema({
//   sessionId: String,
//   studentId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User"
//   },
//   timestamp: Date,
//   status: String
// });

// // 🔒 Prevent duplicate attendance (student + session)
// AttendanceSchema.index(
//   { studentId: 1, sessionId: 1 },
//   { unique: true }
// );

// module.exports = mongoose.model("Attendance", AttendanceSchema);


const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  deviceFingerprint: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    default: "present"
  }
});

// 🔒 Prevent duplicate attendance (student + session)
AttendanceSchema.index(
  { studentId: 1, sessionId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Attendance", AttendanceSchema);
