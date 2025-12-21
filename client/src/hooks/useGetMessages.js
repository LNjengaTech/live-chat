//hook to fetch the messages from the database whenever a user clicks on a conversation in the sidebar.
//it will watch for changes in the selectedConversation


import { useEffect, useState } from "react";
import useConversation from "../store/useConversation";
import { apiRequest } from "../utils/api";

const useGetMessages = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessages, selectedConversation } = useConversation();

  useEffect(() => {
    const getMessages = async () => {
      if (!selectedConversation?._id) return;
      
      setLoading(true);
      try {
        const data = await apiRequest(`/api/messages/${selectedConversation._id}`);
        setMessages(data);
      } catch (error) {
        console.error("Error fetching messages:", error);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    getMessages();
  }, [selectedConversation?._id, setMessages]);

  return { messages, loading };
};

export default useGetMessages;



// import { useEffect, useState, useRef } from "react"; // Add useRef
// import useConversation from "../store/useConversation";
// import { useSocketContext } from "../context/SocketContext";
// import useAuthStore from "../store/useAuthStore";

// const useGetMessages = () => {
//     const [loading, setLoading] = useState(false);
//     const { messages, setMessages, selectedConversation } = useConversation();
//     const { socket } = useSocketContext();
//     const { authUser } = useAuthStore();
    
//     // Keep track of the previous ID to prevent clearing on refresh
//     const lastIdRef = useRef(null);

//     useEffect(() => {
//         const getMessages = async () => {
//             setLoading(true);
//             try {
//                 const res = await fetch(`/api/messages/${selectedConversation._id}`);
//                 const data = await res.json();
                
//                 if (data.error) throw new Error(data.error);
                
//                 setMessages(data);
                
//                 if (socket && data.length > 0) {
//                     socket.emit("markMessagesAsRead", {
//                         conversationId: selectedConversation._id,
//                         userId: authUser._id,
//                     });
//                 }
//             } catch (error) {
//                 console.error("Error fetching messages:", error.message);
//                 // Only clear if it's a genuine auth error (401)
//                 if(error.message.includes("Unauthorized")) setMessages([]);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         if (selectedConversation?._id) {
//             // Only run if the conversation ID has actually changed
//             // This prevents the "disappearing" effect on refresh
//             getMessages();
//             lastIdRef.current = selectedConversation._id;
//         }
//     }, [selectedConversation?._id, setMessages, socket, authUser._id]);

//     return { messages, loading };
// };

// export default useGetMessages;