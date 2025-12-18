import useGetConversations from "../../hooks/useGetConversations";
import Conversation from "./Conversation";


const Conversations = () => {
	const { loading, conversations } = useGetConversations();

	return (
		<div className='py-2 flex flex-col overflow-auto'>
			{/* If there are no conversations, show a small hint */}
			{!loading && conversations.length === 0 && (
				<p className="text-center text-xs opacity-50 mt-4">No users found.</p>
			)}

			{conversations.map((conversation, idx) => (
				<Conversation
					key={conversation._id}
					conversation={conversation}
					// Check if it's the last one for styling purposes
					lastIdx={idx === conversations.length - 1}
				/>
			))}

			{loading ? <span className='loading loading-spinner mx-auto'></span> : null}
		</div>
	);
};

export default Conversations;