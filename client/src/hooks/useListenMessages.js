//this hook stays awake to catch incoming messages.

import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext";
import useConversation from "../store/useConversation";
import useAuthStore from "../store/useAuthStore";

const useListenMessages = () => {
  const { socket } = useSocketContext();
  const { addMessage, markMessagesAsRead, selectedConversation, deleteMessage } = useConversation();
  const { authUser } = useAuthStore();

  useEffect(() => {
    if (!socket) return;

    // Listen for new messages
    const handleNewMessage = (newMessage) => {
      addMessage(newMessage);
      
      // Auto-mark as read if we're viewing this conversation
      if (selectedConversation?._id === newMessage.senderId) {
        socket.emit("markMessagesAsRead", {
          conversationId: newMessage.senderId,
          userId: authUser._id,
        });
      }
    };

    // Listen for read receipts
    const handleMessagesRead = ({ conversationId }) => {
      // If the person who read the messages is the one we're chatting with
      if (selectedConversation?._id === conversationId) {
        markMessagesAsRead(conversationId);
      }
    };

    // NEW: Listen for message deletion
    const handleMessageDeleted = ({ messageId }) => {
      deleteMessage(messageId);
    };

    // Register all listeners
    socket.on("newMessage", handleNewMessage);
    socket.on("messagesRead", handleMessagesRead);
    socket.on("messageDeleted", handleMessageDeleted);

    // Cleanup on unmount
    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("messagesRead", handleMessagesRead);
      socket.off("messageDeleted", handleMessageDeleted);
    };
  }, [socket, addMessage, markMessagesAsRead, selectedConversation, deleteMessage, authUser]);
};

export default useListenMessages;

// import { useEffect } from "react";
// import { useSocketContext } from "../context/SocketContext";
// import useConversation from "../store/useConversation";

// const useListenMessages = () => {
//     const { socket } = useSocketContext();
//     const { messages, setMessages, selectedConversation } = useConversation();

//     useEffect(() => {
//         if (!socket) return;

//         // Listen for new messages
//         socket.on("newMessage", (newMessage) => {
//             setMessages([...messages, newMessage]);
//         });

//         // Listen for the "Read Receipt" update from the other user
//         socket.on("messagesRead", ({ conversationId }) => {
//             // If the person who read the messages is the one we are currently chatting with
//             if (selectedConversation?._id === conversationId) {
//                 setMessages((prevMessages) => {
//                     return prevMessages.map((msg) => {
//                         if (!msg.shouldSeen) {
//                             return { ...msg, shouldSeen: true };
//                         }
//                         return msg;
//                     });
//                 });
//             }
//         });

//         return () => {
//             socket.off("newMessage");
//             socket.off("messagesRead");
//         };
//     }, [socket, setMessages, messages, selectedConversation?._id]);
// };

// export default useListenMessages;