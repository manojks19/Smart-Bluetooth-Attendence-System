import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Card from "../components/Card";
import Button from "../components/Button";
import { logoutUser } from "../auth/auth";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const COLORS = ["#16a34a", "#dc2626"];

const Analytics = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  // =========================
  // FETCH ANALYTICS
  // =========================
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get("/analytics/overview");
        setData(res.data);
      } catch {
        alert("Failed to load analytics");
      }
    };
    fetchAnalytics();
  }, []);

  // =========================
  // SAFE MEMOIZED DATA
  // =========================
  const attendanceDistribution = useMemo(() => {
    if (!data || !data.attendanceByStudent) return [];

    const good = data.attendanceByStudent.filter(
      s => s.attendancePercentage >= 75
    ).length;

    const atRisk =
      data.attendanceByStudent.length - good;

    return [
      { name: "Healthy", value: good },
      { name: "At Risk", value: atRisk }
    ];
  }, [data]);

  const proxyTrend = useMemo(() => {
    if (!data) return [];
    return [
      { name: "Proxy Attempts", value: data.proxyAttempts }
    ];
  }, [data]);

  // =========================
  // LOADING STATE (NO EARLY RETURN)
  // =========================
  if (!data) {
    return (
      <div className="max-w-6xl mx-auto mt-10 px-4">
        <p className="text-sm text-muted">Loading analytics…</p>
      </div>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">
          Attendance Intelligence
        </h1>
        <div className="flex gap-3">
          <Button onClick={() => navigate("/teacher")}>
            Back
          </Button>
          <Button
            className="bg-red-600"
            onClick={() => {
              logoutUser();
              navigate("/login");
            }}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* SYSTEM STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card>
          <p className="text-sm text-muted">Total Sessions</p>
          <p className="text-2xl font-bold">
            {data.totalSessions}
          </p>
        </Card>

        <Card>
          <p className="text-sm text-muted">
            Proxy Attempts
          </p>
          <p className="text-2xl font-bold text-red-600">
            {data.proxyAttempts}
          </p>
        </Card>

        <Card>
          <p className="text-sm text-muted">
            Students Tracked
          </p>
          <p className="text-2xl font-bold">
            {data.attendanceByStudent.length}
          </p>
        </Card>
      </div>

      {/* VISUAL INSIGHTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <Card>
          <h2 className="font-semibold mb-4">
            Attendance Health
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={attendanceDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
              >
                {attendanceDistribution.map((_, i) => (
                  <Cell
                    key={i}
                    fill={COLORS[i]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="font-semibold mb-4">
            Security Risk Indicator
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={proxyTrend}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#dc2626"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* AT-RISK STUDENTS */}
      <Card>
        <h2 className="text-lg font-semibold text-red-600 mb-4">
          At-Risk Students (Below 75%)
        </h2>

        {data.attendanceByStudent.filter(
          s => s.attendancePercentage < 75
        ).length === 0 ? (
          <p className="text-sm text-muted">
            No students at risk
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">
                  Name
                </th>
                <th>Email</th>
                <th className="text-center">
                  %
                </th>
              </tr>
            </thead>
            <tbody>
              {data.attendanceByStudent
                .filter(
                  s => s.attendancePercentage < 75
                )
                .map(s => (
                  <tr
                    key={s.studentId}
                    className="border-b bg-red-50"
                  >
                    <td className="py-2">
                      {s.name}
                    </td>
                    <td>{s.email}</td>
                    <td className="text-center font-bold text-red-600">
                      {s.attendancePercentage.toFixed(2)}%
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
};

export default Analytics;
