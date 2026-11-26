import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import AuditLogs from "./pages/AuditLogs";
import Analytics from "./pages/Analytics";
import CreateStudent from "./pages/CreateStudent";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN (PUBLIC) */}
        <Route
          path="/"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <Login />
            </div>
          }
        />
        <Route
          path="/login"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <Login />
            </div>
          }
        />

        {/* TEACHER ROUTES */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute allowedRole="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/audit-logs"
          element={
            <ProtectedRoute allowedRole="teacher">
              <AuditLogs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/analytics"
          element={
            <ProtectedRoute allowedRole="teacher">
              <Analytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/create-student"
          element={
            <ProtectedRoute allowedRole="teacher">
              <CreateStudent />
            </ProtectedRoute>
          }
        />

        {/* STUDENT ROUTE */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
