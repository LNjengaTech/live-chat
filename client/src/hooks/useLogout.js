import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import { apiRequest } from "../utils/api";

const useLogout = () => {
  const [loading, setLoading] = useState(false);
  const { logout: clearAuth } = useAuthStore();

  const logout = async () => {
    setLoading(true);
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
      clearAuth();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, logout };
};

export default useLogout;
