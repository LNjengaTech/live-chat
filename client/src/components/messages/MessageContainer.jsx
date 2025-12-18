import Messages from "./Messages";
import MessageInput from "./MessageInput";
import useConversation from "../../store/useConversation";
import { MessageSquare } from "lucide-react";

const MessageContainer = () => {
	const { selectedConversation } = useConversation();

	return (
		<div className='flex-1 flex flex-col h-full bg-white/30 dark:bg-transparent'>
			{!selectedConversation ? (
				<NoChatSelected />
			) : (
				<>
					{/* Header */}
					<div className='p-4 border-b border-gray-300 dark:border-gray-700 flex items-center gap-3 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md'>
						<img src={selectedConversation.profilePic} className='w-10 h-10 rounded-full' alt='avatar' />
						<span className='font-bold'>{selectedConversation.username}</span>
					</div>

					<Messages />
					<MessageInput />
				</>
			)}
		</div>
	);
};

const NoChatSelected = () => {
	return (
		<div className='flex items-center justify-center w-full h-full'>
			<div className='px-4 text-center sm:text-lg md:text-xl text-gray-500 font-semibold flex flex-col items-center gap-2'>
				<p>Welcome to Chatx</p>
				<p>Select a chat to start messaging</p>
				<MessageSquare className='text-3xl md:text-6xl text-center' />
			</div>
		</div>
	);
};

export default MessageContainer;