import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { logoutUser } from "../auth/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import StatCard from "../components/StatCard";

const TeacherDashboard = () => {
  const [session, setSession] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const navigate = useNavigate();

  // ============================
  // LOAD ACTIVE SESSION
  // ============================
  useEffect(() => {
  
    const loadSession = async () => {
      try {
        const res = await api.get("/session/active");
        if (res.data.session) {
          setSession(res.data.session);
          startTimer(res.data.session.attendanceEnd);
        }
      } catch {
        setSession(null);
      }
    };

    loadSession();
  }, []);

  // ============================
  // TIMER
  // ============================
  const startTimer = (endTime) => {
    const interval = setInterval(() => {
      const diff =
        new Date(endTime).getTime() - new Date().getTime();

      if (diff <= 0) {
        clearInterval(interval);
        setSession(null);
        setTimeLeft(0);
      } else {
        setTimeLeft(Math.floor(diff / 1000));
      }
    }, 1000);
  };

  // ============================
  // START ATTENDANCE
  // ============================
  const startAttendance = async () => {
    try {
      const res = await api.post("/session/start");
      setSession(res.data);
      startTimer(res.data.attendanceEnd);
    } catch {
      alert("Failed to start attendance");
    }
  };

  // ============================
  // DOWNLOAD PDF
  // ============================
  const downloadPDF = async () => {
    if (!session) return;

    try {
      const res = await api.get(
        `/attendance/report/pdf/${session.sessionId}`,
        { responseType: "blob" }
      );

      const blob = new Blob([res.data], {
        type: "application/pdf"
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "attendance_register.pdf";
      link.click();
    } catch {
      alert("Failed to download PDF");
    }
  };

  // ============================
  // HELPERS
  // ============================
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <h1 className="text-2xl font-bold mb-1">
        Teacher Dashboard
      </h1>
      <p className="text-sm text-muted mb-6">
        Manage attendance sessions
      </p>

      {/* ============================
          STATS
      ============================ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard
          title="Session Status"
          value={session ? "ACTIVE" : "INACTIVE"}
        />
        <StatCard
          title="Session ID"
          value={session ? session.sessionId : "—"}
        />
        <StatCard
          title="Time Remaining"
          value={session ? formatTime(timeLeft) : "—"}
        />
      </div>

      {/* ============================
          ACTIONS
      ============================ */}
      <Card>
        {/* PRIMARY ACTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <Button
            onClick={startAttendance}
            disabled={!!session}
          >
            Start Attendance Session
          </Button>

          <Button
            onClick={downloadPDF}
            disabled={!session}
          >
            Download Attendance PDF
          </Button>
        </div>

        {/* MANAGEMENT ACTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            onClick={() => navigate("/teacher/audit-logs")}
            className="bg-gray-700"
          >
            Audit Logs
          </Button>

          <Button
            onClick={() => navigate("/teacher/analytics")}
            className="bg-indigo-600"
          >
            Analytics
          </Button>

          <Button
            onClick={() => navigate("/teacher/create-student")}
            className="bg-green-600"
          >
            Create Student
          </Button>
        </div>

        {/* LOGOUT */}
        <div className="mt-6 text-right">
          <button
            onClick={handleLogout}
            className="text-sm text-danger underline"
          >
            Logout
          </button>
        </div>
      </Card>
    </div>
  );
};

export default TeacherDashboard;
