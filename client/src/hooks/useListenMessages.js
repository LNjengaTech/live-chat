//this hook stays awake to catch incoming messages.



import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext"; // We'll create this next
import useConversation from "../store/useConversation";

const useListenMessages = () => {
	const { socket } = useSocketContext();
	const { messages, setMessages } = useConversation();

	useEffect(() => {
		socket?.on("newMessage", (newMessage) => {
			//optional addition - a notification sound here
			setMessages([...messages, newMessage]);
		});

		return () => socket?.off("newMessage");
	}, [socket, setMessages, messages]);
};
export default useListenMessages;