const AuditLog = require("../models/AuditLog");

const logAudit = async ({
  action,
  user,
  sessionId = null,
  metadata = {}
}) => {
  try {
    await AuditLog.create({
      action,
      userId: user.id,   // ObjectId-compatible
      role: user.role,
      sessionId,
      metadata
    });
  } catch (err) {
    console.error("Audit log failed:", err.message);
  }
};

module.exports = logAudit;
