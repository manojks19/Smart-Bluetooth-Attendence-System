// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/api";
// import { logoutUser } from "../auth/auth";
// import Card from "../components/Card";
// import Button from "../components/Button";

// const StudentDashboard = () => {
//   const [sessionId, setSessionId] = useState("");
//   const [status, setStatus] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [bluetoothConnected, setBluetoothConnected] = useState(false);

//   const navigate = useNavigate();

//   // ============================
//   // DEMO BLUETOOTH SCAN
//   // ============================
//   const scanBluetooth = async () => {
//     if (!navigator.bluetooth) {
//       alert("Bluetooth not supported in this browser");
//       return;
//     }

//     try {
//       await navigator.bluetooth.requestDevice({
//         acceptAllDevices: true
//       });

//       // DEMO SUCCESS
//       setBluetoothConnected(true);
//       setStatus("Teacher device detected nearby");
//     } catch (err) {
//       setStatus("Bluetooth scan cancelled");
//     }
//   };

//   // ============================
//   // MARK ATTENDANCE
//   // ============================
//   const markAttendance = async () => {
//     if (!bluetoothConnected) {
//       setStatus("Please scan teacher device first");
//       return;
//     }

//     if (!sessionId) {
//       setStatus("Please enter session ID");
//       return;
//     }

//     try {
//       setLoading(true);
//       setStatus("");

//       await api.post("/attendance/mark", { sessionId });

//       setSuccess(true);
//       setStatus("Attendance marked successfully");
//     } catch (err) {
//       setSuccess(false);
//       setStatus(
//         err.response?.data?.message || "Attendance failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ============================
//   // LOGOUT
//   // ============================
//   const handleLogout = () => {
//     logoutUser();
//     navigate("/login");
//   };

//   return (
//     <div className="max-w-md mx-auto mt-16 px-4">
//       <Card>
//         <h1 className="text-xl font-bold text-center mb-1">
//           Student Dashboard
//         </h1>
//         <p className="text-sm text-muted text-center mb-6">
//           Bluetooth-based attendance
//         </p>

//         {/* BLUETOOTH SCAN */}
//         <Button
//           onClick={scanBluetooth}
//           className={`w-full mb-4 ${
//             bluetoothConnected ? "bg-green-600" : ""
//           }`}
//         >
//           {bluetoothConnected
//             ? "Teacher Device Detected"
//             : "Scan Teacher Device (Bluetooth)"}
//         </Button>

//         {/* SESSION INPUT */}
//         <div className="mb-4">
//           <label className="text-sm font-medium">
//             Session ID
//           </label>
//           <input
//             type="text"
//             placeholder="Enter session ID"
//             value={sessionId}
//             onChange={(e) => setSessionId(e.target.value)}
//             disabled={!bluetoothConnected || success}
//             className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
//           />
//         </div>

//         {/* STATUS MESSAGE */}
//         {status && (
//           <div
//             className={`text-sm p-2 rounded mb-4 ${
//               success
//                 ? "bg-green-100 text-success"
//                 : "bg-blue-100 text-blue-700"
//             }`}
//           >
//             {status}
//           </div>
//         )}

//         {/* MARK BUTTON */}
//         <Button
//           onClick={markAttendance}
//           disabled={loading || success}
//           className="w-full"
//         >
//           {loading
//             ? "Marking..."
//             : success
//             ? "Attendance Marked"
//             : "Mark Attendance"}
//         </Button>

//         {/* LOGOUT */}
//         <div className="mt-6 text-right">
//           <button
//             onClick={handleLogout}
//             className="text-sm text-danger underline"
//           >
//             Logout
//           </button>
//         </div>
//       </Card>
//     </div>
//   );
// };

//  export default StudentDashboard;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { logoutUser } from "../auth/auth";
import Card from "../components/Card";
import Button from "../components/Button";

const StudentDashboard = () => {
  const [sessionId, setSessionId] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bluetoothConnected, setBluetoothConnected] = useState(false);

  const navigate = useNavigate();

  // ============================
  // DEVICE FINGERPRINT
  // ============================
  const getDeviceFingerprint = () => {
    return (
      navigator.userAgent +
      "|" +
      screen.width +
      "x" +
      screen.height
    );
  };

  // ============================
  // DEMO BLUETOOTH SCAN
  // ============================
  const scanBluetooth = async () => {
    if (!navigator.bluetooth) {
      alert("Bluetooth not supported");
      return;
    }

    try {
      await navigator.bluetooth.requestDevice({
        acceptAllDevices: true
      });

      setBluetoothConnected(true);
      setStatus("Teacher device detected nearby");
    } catch {
      setStatus("Bluetooth scan cancelled");
    }
  };

  // ============================
  // MARK ATTENDANCE
  // ============================
  const markAttendance = async () => {
    if (!bluetoothConnected) {
      setStatus("Please scan teacher device first");
      return;
    }

    if (!sessionId) {
      setStatus("Please enter session ID");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      const deviceFingerprint = getDeviceFingerprint();

      await api.post("/attendance/mark", {
        sessionId,
        deviceFingerprint
      });

      setSuccess(true);
      setStatus("Attendance marked successfully");
    } catch (err) {
      setSuccess(false);
      setStatus(
        err.response?.data?.message || "Attendance failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <Card>
        <h1 className="text-xl font-bold text-center mb-1">
          Student Dashboard
        </h1>

        <Button
          onClick={scanBluetooth}
          className={`w-full mb-4 ${
            bluetoothConnected ? "bg-green-600" : ""
          }`}
        >
          {bluetoothConnected
            ? "Teacher Device Detected"
            : "Scan Teacher Device (Bluetooth)"}
        </Button>

        <input
          type="text"
          placeholder="Enter session ID"
          value={sessionId}
          onChange={(e) => setSessionId(e.target.value)}
          disabled={!bluetoothConnected || success}
          className="w-full mb-4 px-3 py-2 border rounded-lg"
        />

        {status && (
          <div className="text-sm p-2 rounded mb-4 bg-blue-100">
            {status}
          </div>
        )}

        <Button
          onClick={markAttendance}
          disabled={loading || success}
          className="w-full"
        >
          {loading
            ? "Marking..."
            : success
            ? "Attendance Marked"
            : "Mark Attendance"}
        </Button>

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

export default StudentDashboard;
