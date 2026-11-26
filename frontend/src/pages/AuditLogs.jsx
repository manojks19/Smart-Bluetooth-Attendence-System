import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Card from "../components/Card";
import Button from "../components/Button";
import { logoutUser } from "../auth/auth";

const FILTERS = [
  { key: "ALL", label: "All" },
  { key: "PROXY", label: "Proxy Attempts" },
  { key: "SESSION", label: "Session Events" },
  { key: "ATTENDANCE", label: "Attendance" }
];

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Frontend role guard (UX only)
  useEffect(() => {
    if (localStorage.getItem("role") !== "teacher") {
      navigate("/login");
    }
  }, [navigate]);

  // Fetch logs
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.get("/audit");
        setLogs(res.data);
        setFilteredLogs(res.data);
      } catch {
        alert("Failed to load audit logs");
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  const applyFilter = (type) => {
    setActiveFilter(type);
    if (type === "ALL") {
      setFilteredLogs(logs);
    } else {
      setFilteredLogs(
        logs.filter((log) => log.action.includes(type))
      );
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Audit Logs</h1>

        <div className="flex gap-3">
          <Button onClick={() => navigate("/teacher")}>
            Back to Dashboard
          </Button>
          <Button onClick={handleLogout} className="bg-red-600">
            Logout
          </Button>
        </div>
      </div>

      {/* FIXED FILTER BAR */}
      <div
        className="grid gap-3 mb-4"
        style={{ gridTemplateColumns: "repeat(4, 140px)" }}
      >
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => applyFilter(f.key)}
            className={`h-[40px] rounded-lg text-sm font-medium border
              transition-colors
              ${
                activeFilter === f.key
                  ? "bg-primary text-white"
                  : "bg-white text-gray-700"
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <Card>
        {loading ? (
          <p className="text-sm text-muted">Loading logs...</p>
        ) : filteredLogs.length === 0 ? (
          <p className="text-sm text-muted">No logs found</p>
        ) : (
          <div className="space-y-3 text-sm">
            {filteredLogs.map((log) => {
              const isProxy =
                log.action === "PROXY_ATTEMPT_BLOCKED";

              return (
                <div
                  key={log._id}
                  className={`border rounded-lg p-3 ${
                    isProxy
                      ? "border-red-500 bg-red-50"
                      : "bg-gray-50"
                  }`}
                >
                  <div className="font-semibold text-base">
                    {log.action.replaceAll("_", " ")}
                  </div>

                  <div className="text-muted">
                    User:{" "}
                    <b>{log.userId?.name || "Unknown"}</b>{" "}
                    ({log.role})
                  </div>

                  <div className="text-muted">
                    Session ID: {log.sessionId || "—"}
                  </div>

                  {log.metadata?.deviceFingerprint && (
                    <div className="text-xs text-red-600 mt-1 break-all">
                      Device: {log.metadata.deviceFingerprint}
                    </div>
                  )}

                  <div className="text-xs text-muted mt-2">
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AuditLogs;
