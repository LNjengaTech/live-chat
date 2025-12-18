//this comp loops through the messages fetched by the useGetMessage hook displayings each message in the chat window.

import useGetMessages from "../../hooks/useGetMessages";
import MessageBubble from "./MessageBubble";
import useListenMessages from "../../hooks/useListenMessages";

const Messages = () => {
	const { messages, loading } = useGetMessages();
	useListenMessages();

	return (
		<div className='px-4 flex-1 overflow-auto py-4 space-y-4'>
			{!loading && messages.length > 0 &&
				messages.map((message) => (
					<MessageBubble key={message._id} message={message} />
				))}

			{loading && <div className="text-center opacity-50">Loading chat...</div>}

			{!loading && messages.length === 0 && (
				<p className='text-center opacity-50 mt-10 text-sm'>
					Send a message to start the conversation!
				</p>
			)}
		</div>
	);
};

export default Messages;