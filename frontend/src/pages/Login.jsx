import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Card from "../components/Card";
import Button from "../components/Button";
import { loginUser } from "../auth/auth";

const Login = () => {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // 🔥 READ DIRECTLY FROM FORM (AUTOFILL SAFE)
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        email,
        password
      });

      loginUser(res.data.token, res.data.role);

      navigate(
        res.data.role === "teacher" ? "/teacher" : "/student"
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-[380px]">
      <h1 className="text-xl font-bold text-center text-primary">
        Cambridge Institute of Technology
      </h1>

      <p className="text-sm text-center text-muted mt-1">
        Smart Bluetooth Attendance System
      </p>

      <hr className="my-4" />

      <h2 className="text-lg font-semibold text-center mb-4">
        Login
      </h2>

      {error && (
        <div className="bg-red-100 text-danger text-sm p-2 rounded mb-3">
          {error}
        </div>
      )}

      {/* 🔐 FORM */}
      <form onSubmit={handleLogin}>
        {/* Email */}
        <div className="mb-3">
          <label className="text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="example@cambridge.edu.in"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-sm font-medium">
            Password
          </label>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="••••••••"
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full"
        >
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>

      <p className="text-xs text-center text-muted mt-4">
        Authorized users only
      </p>
    </Card>
  );
};

export default Login;
