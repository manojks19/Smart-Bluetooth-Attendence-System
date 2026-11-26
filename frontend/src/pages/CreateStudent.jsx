import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Card from "../components/Card";
import Button from "../components/Button";

const CreateStudent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleCreate = async () => {
    setStatus("");

    if (!name || !email || !password) {
      setStatus("All fields are required");
      return;
    }

    try {
      await api.post("/users/create-student", {
        name,
        email,
        password
      });

      setStatus("Student created successfully");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setStatus(
        err.response?.data?.message || "Failed to create student"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 px-4">
      <Card>
        <h1 className="text-xl font-bold mb-4">
          Create Student Account
        </h1>

        {status && (
          <div className="text-sm mb-3 text-blue-700">
            {status}
          </div>
        )}

        <div className="mb-3">
          <label className="text-sm font-medium">Name</label>
          <input
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <Button onClick={handleCreate} className="w-full">
          Create Student
        </Button>

        <div className="mt-4 text-right">
          <button
            onClick={() => navigate("/teacher")}
            className="text-sm text-primary underline"
          >
            Back to Dashboard
          </button>
        </div>
      </Card>
    </div>
  );
};

export default CreateStudent;
