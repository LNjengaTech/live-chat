//2nd store: - for the current chat session


import { create } from "zustand";

const useConversation = create((set) => ({
	selectedConversation: JSON.parse(localStorage.getItem("selected-conversation")) || null,

	setSelectedConversation: (selectedConversation) => {
		// Save to local storage so it survives a refresh
		localStorage.setItem("selected-conversation", JSON.stringify(selectedConversation));
		set({ selectedConversation });
	},
	
	messages: [],
	setMessages: (messages) => set({ messages }),
}));

export default useConversation;