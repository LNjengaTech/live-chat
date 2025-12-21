import { useState } from "react";
import { Search } from "lucide-react";
import useConversation from "../../store/useConversation";
import useGetConversations from "../../hooks/useGetConversations";

const SearchInput = () => {
  const [search, setSearch] = useState("");
  const { setSelectedConversation } = useConversation();
  const { conversations } = useGetConversations();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search) return;
    
    if (search.length < 2) {
      alert("Search term must be at least 2 characters long");
      return;
    }

    const conversation = conversations.find((c) =>
      c.username.toLowerCase().includes(search.toLowerCase())
    );

    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    } else {
      alert("No such user found!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 px-2">
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search username..."
          className="w-full py-3 px-5 pr-12 rounded-3xl bg-white dark:bg-gray-800 outline-none border border-gray-200 dark:border-gray-700 shadow-sm text-sm transition-all focus:ring-2 focus:ring-primary-blue"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary-blue text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
        >
          <Search size={18} />
        </button>
      </div>
    </form>
  );
};

export default SearchInput;



// import { useState } from "react";
// import { Search } from "lucide-react";
// import useConversation from "../../store/useConversation";
// import useGetConversations from "../../hooks/useGetConversations";

// const SearchInput = () => {
// 	const [search, setSearch] = useState("");
// 	const { setSelectedConversation } = useConversation();
// 	const { conversations } = useGetConversations();

// 	const handleSubmit = (e) => {
// 		e.preventDefault();
// 		if (!search) return;
// 		if (search.length < 3) {
// 			return alert("Search term must be at least 3 characters long");
// 		}

// 		// Find the user by username (case-insensitive)
// 		const conversation = conversations.find((c) => 
// 			c.username.toLowerCase().includes(search.toLowerCase())
// 		);

// 		if (conversation) {
// 			setSelectedConversation(conversation);
// 			setSearch(""); // Clear search after finding
// 		} else {
// 			alert("No such user found!");
// 		}
// 	};

// 	return (
// 		<form onSubmit={handleSubmit} className='flex items-center gap-2 px-2'>
// 			<div className="relative w-full">
// 				<input
// 					type='text'
// 					placeholder='Search username...'
// 					className='w-full py-3 px-5 pr-12 rounded-3xl bg-white dark:bg-gray-800 outline-none border-none shadow-sm text-sm transition-all focus:ring-2 focus:ring-primary-blue'
// 					value={search}
// 					onChange={(e) => setSearch(e.target.value)}
// 				/>
// 				<button type='submit' className='absolute right-2 top-1/2 -translate-y-1/2 bg-primary-blue text-white p-2 rounded-full hover:bg-blue-600 transition-colors'>
// 					<Search size={18} />
// 				</button>
// 			</div>
// 		</form>
// 	);
// };

// export default SearchInput;