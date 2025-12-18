import Sidebar from "../components/sidebar/Sidebar";
import MessageContainer from "../components/messages/MessageContainer";
import useConversation from "../store/useConversation";

const Home = () => {
	const { selectedConversation } = useConversation();

	return (
		<div className="flex flex-1 overflow-hidden h-full">
			{/* On Mobile: Hide sidebar if a conversation is selected */}
			<div className={`${selectedConversation ? "hidden" : "flex"} md:flex w-full md:w-[400px]`}>
				<Sidebar />
			</div>

			{/* On Mobile: Hide chat window if NO conversation is selected */}
			<div className={`${!selectedConversation ? "hidden" : "flex"} md:flex flex-1`}>
				<MessageContainer />
			</div>
		</div>
	);
};
export default Home;