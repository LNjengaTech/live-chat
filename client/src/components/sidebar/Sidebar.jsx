import { LogOut, Settings } from "lucide-react";
import { useState } from "react";
import SearchInput from "./SearchInput";
import Conversations from "./Conversations";
import useLogout from "../../hooks/useLogout";
import ProfileModal from "../ProfileModal";

const Sidebar = () => {
  const { logout, loading } = useLogout();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      <div className="flex flex-col w-full h-full border-r border-gray-300 dark:border-gray-700 bg-gradient-to-br from-light-bg/50 to-white/50 dark:from-transparent dark:to-transparent">
        {/* Header Section */}
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold px-2 tracking-tight bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              FastChat
            </h2>
            <div className="flex items-center gap-2">
              {/* Settings Button */}
              <button
                onClick={() => setShowProfile(true)}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                title="Profile Settings"
              >
                <Settings size={20} />
              </button>
              
              {/* Logout Button */}
              <button
                onClick={logout}
                disabled={loading}
                className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 transition-colors disabled:opacity-50"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
          
          {/* Search Input */}
          <SearchInput />
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          <Conversations />
        </div>
      </div>

      {/* Profile Modal */}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </>
  );
};

export default Sidebar;




// import SearchInput from "./SearchInput";
// import Conversations from "./Conversations"; //this will map through useGetConversations

// const Sidebar = () => {
// 	return (
// 		<div className='flex flex-col w-full h-full border-r border-gray-300 dark:border-gray-700 bg-light-bg/50 dark:bg-transparent'>
// 			<div className='p-4 space-y-4'>
// 				<h2 className='text-2xl font-bold px-2 tracking-tight'>FastChat</h2>
// 				<SearchInput />
// 			</div>
			
// 			<div className='flex-1 overflow-y-auto'>
// 				<Conversations />
// 			</div>
// 		</div>
// 	);
// };

// export default Sidebar;