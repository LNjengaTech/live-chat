//2nd store: - for the current chat session

import { create } from "zustand";

const useConversation = create((set) => ({
  selectedConversation: null,
  messages: [],
  
  setSelectedConversation: (conversation) => {
    set({ 
      selectedConversation: conversation,
      messages: [] // Clear messages when switching conversations
    });
  },
  
  setMessages: (messages) => {
    const safeMessages = Array.isArray(messages) ? messages : [];
    set({ messages: safeMessages });
  },

  // NEW: Add a single message (for real-time updates)
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),

  // NEW: Delete a message from state
  deleteMessage: (messageId) => set((state) => ({
    messages: state.messages.filter(msg => msg._id !== messageId)
  })),

  // NEW: Update message properties (like read status)
  updateMessageStatus: (messageId, updates) => set((state) => ({
    messages: state.messages.map(msg => 
      msg._id === messageId ? { ...msg, ...updates } : msg
    )
  })),

  // NEW: Mark all messages from a sender as read
  markMessagesAsRead: (senderId) => set((state) => ({
    messages: state.messages.map(msg => 
      msg.senderId === senderId && !msg.shouldSeen
        ? { ...msg, shouldSeen: true }
        : msg
    )
  })),

  // NEW: Clear conversation (useful for back button on mobile)
  clearConversation: () => set({
    selectedConversation: null,
    messages: []
  })
}));

export default useConversation;







// import { create } from "zustand";

// const useConversation = create((set) => ({
//   selectedConversation: null,
//   messages: [],
  
//   setSelectedConversation: (conversation) => {
//     set({ 
//       selectedConversation: conversation,
//       messages: [] // Clear messages when switching conversations
//     });
//   },
  
//   setMessages: (messages) => {
//     const safeMessages = Array.isArray(messages) ? messages : [];
//     set({ messages: safeMessages });
//   },

//   addMessage: (message) => set((state) => ({
//     messages: [...state.messages, message]
//   })),

//   deleteMessage: (messageId) => set((state) => ({
//     messages: state.messages.filter(msg => msg._id !== messageId)
//   })),

//   updateMessageStatus: (messageId, updates) => set((state) => ({
//     messages: state.messages.map(msg => 
//       msg._id === messageId ? { ...msg, ...updates } : msg
//     )
//   })),

//   markMessagesAsRead: (senderId) => set((state) => ({
//     messages: state.messages.map(msg => 
//       msg.senderId === senderId && !msg.shouldSeen
//         ? { ...msg, shouldSeen: true }
//         : msg
//     )
//   })),

//   clearConversation: () => set({
//     selectedConversation: null,
//     messages: []
//   })
// }));

// export default useConversation;









// import { create } from "zustand";

// const useConversation = create((set) => ({
//     selectedConversation: JSON.parse(localStorage.getItem("selected-conversation")) || null,

//     setSelectedConversation: (selectedConversation) => {
//         localStorage.setItem("selected-conversation", JSON.stringify(selectedConversation));
//         set({ selectedConversation });
//     },
    
//     messages: [],
//     //Improved setMessages with an internal safety check
//     setMessages: (messages) => set({ 
//         messages: Array.isArray(messages) ? messages : [] 
//     }),
// }));

// export default useConversation;