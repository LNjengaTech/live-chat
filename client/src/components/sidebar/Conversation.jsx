import { useSocketContext } from "../../context/SocketContext";
import useConversation from "../../store/useConversation";
import { getProfilePicUrl } from "../../utils/profilePic";

const Conversation = ({ conversation }) => {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();

  if (!conversation) return null;

  const isSelected = selectedConversation?._id === conversation._id;
  const isOnline = onlineUsers.includes(conversation._id);

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all mx-2 mb-1
        ${isSelected
          ? "bg-primary-blue text-white shadow-md"
          : "hover:bg-white/70 dark:hover:bg-gray-800/70"
        }`}
      onClick={() => setSelectedConversation(conversation)}
    >
      <div className="relative">
        <img
          src={getProfilePicUrl(conversation.profilePic)} 
          onError={(e) => {
            e.target.src = "/avatar.png"; // Fallback if image fails to load
          }}
          className={`w-12 h-12 rounded-full border-2 object-cover ${
            isSelected ? "border-blue-300" : "border-white dark:border-gray-700"
          }`}
          alt="avatar"
        />

        {isOnline && (
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline">
          <h3
            className={`font-bold text-sm truncate ${
              isSelected ? "text-white" : ""
            }`}
          >
            {conversation.username}
          </h3>
        </div>
        <p
          className={`text-[11px] truncate ${
            isSelected
              ? "text-blue-100"
              : isOnline
              ? "text-green-500 font-medium"
              : "opacity-60"
          }`}
        >
          {isOnline ? "Online" : "Offline"}
        </p>
      </div>
    </div>
  );
};

export default Conversation;



// import { useSocketContext } from "../../context/SocketContext";
// import useConversation from "../../store/useConversation";

// const Conversation = ({ conversation }) => {
//     const { selectedConversation, setSelectedConversation } = useConversation();
//     const { onlineUsers } = useSocketContext(); // Get the list of online IDs
    
//     if (!conversation) return null;

//     const isSelected = selectedConversation?._id === conversation._id;
    
//     // Check if this specific user is in the onlineUsers array
//     const isOnline = onlineUsers.includes(conversation._id);

//     return (
//         <div
//             className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all mx-2
//                 ${isSelected ? "bg-primary-blue text-white" : "hover:bg-white/50 dark:hover:bg-gray-800"}`}
//             onClick={() => setSelectedConversation(conversation)}
//         >
//             <div className="relative">
//                 <img 
//                     //src={conversation.profilePic} 
//                     src="/avatar.png"
//                     className={`w-12 h-12 rounded-full border-2 ${isSelected ? 'border-blue-300' : 'border-white'}`} 
//                     alt="user avatar" 
//                 />
                
//                 {/* The Online Status Indicator */}
//                 {isOnline && (
//                     <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
//                 )}
//             </div>

//             <div className="flex-1 min-w-0">
//                 <div className="flex justify-between items-baseline">
//                     <h3 className={`font-bold text-sm truncate ${isSelected ? "text-white" : ""}`}>
//                         {conversation.username}
//                     </h3>
//                 </div>
//                 <p className={`text-[11px] truncate ${isSelected ? "text-blue-100" : isOnline ? "text-green-500 font-medium" : "opacity-60"}`}>
//                     {isOnline ? "Online" : "Offline"}
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Conversation;