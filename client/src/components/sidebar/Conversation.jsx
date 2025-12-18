import useConversation from "../../store/useConversation";

const Conversation = ({ conversation }) => {
	const { selectedConversation, setSelectedConversation } = useConversation();
	if (!conversation) return null;
	const isSelected = selectedConversation?._id === conversation._id;

	return (
		<div
			className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all
				${isSelected ? "bg-primary-blue text-white" : "hover:bg-white/50 dark:hover:bg-gray-800"}`}
			onClick={() => setSelectedConversation(conversation)}
		>
			<div className="relative">
				<img src={conversation.profilePic} className="w-12 h-12 rounded-full border-2 border-white" alt="user avatar" />
				{/* We'll add real-time online status here later with Sockets */}
			</div>

			<div className="flex-1 min-w-0">
				<div className="flex justify-between items-baseline">
					<h3 className={`font-bold text-sm truncate ${isSelected ? "text-white" : ""}`}>
						{conversation.username}
					</h3>
				</div>
				<p className={`text-xs truncate ${isSelected ? "text-blue-100" : "opacity-60"}`}>
					Click to chat
				</p>
			</div>
		</div>
	);
};
export default Conversation;