import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import { apiRequest } from "../utils/api";

const useUpdateProfile = () => {
  const [loading, setLoading] = useState(false);
  const { updateProfilePic } = useAuthStore();

  const updateProfile = async (formData) => {
    setLoading(true);
    try {
      const data = await apiRequest("/api/users/profile", {
        method: "PUT",
        headers: {}, // Don't set Content-Type for FormData
        body: formData,
      });

      updateProfilePic(data.profilePic);
      return data;
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { updateProfile, loading };
};

export default useUpdateProfile;