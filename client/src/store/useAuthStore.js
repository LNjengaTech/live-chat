//**Using Zustand instaed of context */

//first store: - for the user's identity

import { create } from "zustand";

const useAuthStore = create((set) => ({
	authUser: JSON.parse(localStorage.getItem("chat-user")) || null,
	setAuthUser: (user) => {
		localStorage.setItem("chat-user", JSON.stringify(user));
		set({ authUser: user });
	},
}));

export default useAuthStore;