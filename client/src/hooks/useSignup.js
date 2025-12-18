import { useState } from "react";
import useAuthStore from "../store/useAuthStore";


const useSignup = () => {
	const [loading, setLoading] = useState(false);
	const { setAuthUser } = useAuthStore();

	const signup = async ({ username, password, confirmPassword, gender }) => {
		setLoading(true);
		try {
			const res = await fetch("/api/auth/signup", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ username, password, confirmPassword, gender }),
			});

			const data = await res.json();
			if (data.error) throw new Error(data.error);

			setAuthUser(data);
		} catch (error) {
			alert(error.message);
		} finally {
			setLoading(false);
		}
	};

	return { loading, signup };
};
export default useSignup;