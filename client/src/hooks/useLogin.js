import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import { apiRequest } from "../utils/api";

const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthStore();

  const login = async (username, password) => {
    if (!username || !password) {
      throw new Error("Please fill in all fields");
    }

    setLoading(true);
    try {
      const data = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      setAuthUser(data);
      return data;
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, login };
};

export default useLogin;


// import { useState } from "react";
// import useAuthStore from "../store/useAuthStore";

// const useLogin = () => {
// 	const [loading, setLoading] = useState(false);
// 	const { setAuthUser } = useAuthStore();

// 	const login = async (username, password) => {
// 		// Basic validation
// 		if (!username || !password) {
// 			alert("Please fill in all fields");
// 			return;
// 		}

// 		setLoading(true);
// 		try {
// 			const res = await fetch("/api/auth/login", {
// 				method: "POST",
// 				headers: { "Content-Type": "application/json" },
// 				body: JSON.stringify({ username, password }),
// 			});

// 			const data = await res.json();
// 			if (data.error) {
// 				throw new Error(data.error);
// 			}

// 			// Store user in local storage and Zustand state
// 			setAuthUser(data);
// 		} catch (error) {
// 			alert(error.message);
// 		} finally {
// 			setLoading(false);
// 		}
// 	};

// 	return { loading, login };
// };

// export default useLogin;