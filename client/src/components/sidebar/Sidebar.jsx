import SearchInput from "./SearchInput";
import Conversations from "./Conversation"; // This will map through useGetConversations

const Sidebar = () => {
	return (
		<div className='flex flex-col w-full h-full border-r border-gray-300 dark:border-gray-700 bg-light-bg/50 dark:bg-transparent'>
			<div className='p-4 space-y-4'>
				<h2 className='text-2xl font-bold px-2 tracking-tight'>Chatx</h2>
				<SearchInput />
			</div>
			
			<div className='flex-1 overflow-y-auto'>
				<Conversations />
			</div>
		</div>
	);
};

export default Sidebar;