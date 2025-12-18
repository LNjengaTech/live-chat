//here i will check if the message is sent by the auth user or received from others then align and style accordingly

import useAuthStore from "../../store/useAuthStore";
import useConversation from "../../store/useConversation";

const MessageBubble = ({ message }) => {
	const { authUser } = useAuthStore();
	const { selectedConversation } = useConversation();

	const fromMe = message.senderId === authUser._id;
	const chatClassName = fromMe ? "justify-end" : "justify-start";
	const bubbleBgColor = fromMe ? "bg-primary-blue text-white" : "bg-white dark:bg-gray-800";
	const shakeClass = message.shouldShake ? "animate-bounce" : ""; // For fun later!

	return (
		<div className={`flex ${chatClassName}`}>
			<div className={`max-w-[75%] p-3 px-4 rounded-2xl text-sm shadow-sm transition-all
				${bubbleBgColor} ${shakeClass}
				${fromMe ? "rounded-tr-none" : "rounded-tl-none"}
			`}>
				{message.message}
				<div className='text-[10px] opacity-50 mt-1 text-right'>
					{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
				</div>
			</div>
		</div>
	);
};

export default MessageBubble;