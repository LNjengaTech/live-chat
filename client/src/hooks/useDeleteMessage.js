import { useState } from "react";
import useConversation from "../store/useConversation";
import { apiRequest } from "../utils/api";

const useDeleteMessage = () => {
  const [loading, setLoading] = useState(false);
  const { deleteMessage } = useConversation();

  const removeMessage = async (messageId) => {
    setLoading(true);
    try {
      await apiRequest(`/api/messages/${messageId}`, {
        method: "DELETE",
      });

      deleteMessage(messageId);
    } catch (error) {
      console.error("Error deleting message:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { removeMessage, loading };
};

export default useDeleteMessage;
