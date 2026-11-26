import { jwtDecode } from "jwt-decode";

export const loginUser = (token, role) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

// ✅ EXPIRY-AWARE LOGIN CHECK
export const isLoggedIn = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    // ⛔ Token expired
    if (decoded.exp < currentTime) {
      logoutUser();
      return false;
    }

    return true;
  } catch {
    // ⛔ Invalid token
    logoutUser();
    return false;
  }
};

export const getRole = () => {
  return localStorage.getItem("role");
};
