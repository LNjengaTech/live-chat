//**Using Zustand instaed of context */

//first store: - for the user's identity

import { create } from "zustand";

const useAuthStore = create((set) => ({
  authUser: JSON.parse(localStorage.getItem("chat-user")) || null,
  
  setAuthUser: (user) => {
    if (user) {
      localStorage.setItem("chat-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("chat-user");
    }
    set({ authUser: user });
  },

  updateProfilePic: (profilePic) => set((state) => {
    const updatedUser = { ...state.authUser, profilePic };
    localStorage.setItem("chat-user", JSON.stringify(updatedUser));
    return { authUser: updatedUser };
  }),

  logout: () => {
    localStorage.removeItem("chat-user");
    localStorage.removeItem("selected-conversation");
    set({ authUser: null });
  }
}));

export default useAuthStore;

// import { create } from "zustand";

// const useAuthStore = create((set) => ({
// 	authUser: JSON.parse(localStorage.getItem("chat-user")) || null,
// 	setAuthUser: (user) => {
// 		localStorage.setItem("chat-user", JSON.stringify(user));
// 		set({ authUser: user });
// 	},
// }));

// export default useAuthStore;