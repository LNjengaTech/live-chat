//hook to send a message to the backend and update the messages state in the conversation store
//the UI updates automatically/immediately via zustand state management

import { useState } from "react";
import useConversation from "../store/useConversation";
import { apiRequest } from "../utils/api";

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const { addMessage, selectedConversation } = useConversation();

  const sendMessage = async (messageText) => {
    if (!messageText.trim()) return;

    setLoading(true);
    try {
      const data = await apiRequest(`/api/messages/send/${selectedConversation._id}`, {
        method: "POST",
        body: JSON.stringify({ message: messageText }),
      });

      addMessage(data);
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
};

export default useSendMessage;


// import { useState } from "react";
// import useConversation from "../store/useConversation";


// const useSendMessage = () => {
// 	const [sendLoading, setSendLoading] = useState(false);
// 	const { messages, setMessages, selectedConversation } = useConversation();

// 	const sendMessage = async (messageText) => {
// 		setSendLoading(true);
// 		try {
// 			const res = await fetch(`/api/messages/send/${selectedConversation._id}`, {
// 				method: "POST",
// 				headers: { "Content-Type": "application/json" },
// 				body: JSON.stringify({ message: messageText }),
// 			});
// 			const data = await res.json();
// 			if (data.error) throw new Error(data.error);

// 			setMessages([...messages, data]);
// 		} catch (error) {
// 			console.error(error.message);
// 		} finally {
// 			setSendLoading(false);
// 		}
// 	};

// 	return { sendMessage, sendLoading };
// };

// export default useSendMessage;