//here i will check if the message is sent by the auth user or received from others then align and style accordingly

import { useState } from "react";
import useAuthStore from "../../store/useAuthStore";
import { Check, CheckCheck, Trash2, MoreVertical } from "lucide-react";
import useDeleteMessage from "../../hooks/useDeleteMessage";

const MessageBubble = ({ message }) => {
  const { authUser } = useAuthStore();
  const { removeMessage, loading } = useDeleteMessage();
  const [showMenu, setShowMenu] = useState(false);

  const fromMe = message.senderId === authUser._id;
  const chatClassName = fromMe ? "justify-end" : "justify-start";
  const bubbleBgColor = fromMe
    ? "bg-primary-blue text-white"
    : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100";

  const handleDelete = async () => {
    if (window.confirm("Delete this message?")) {
      try {
        await removeMessage(message._id);
        setShowMenu(false);
      } catch (error) {
        alert("Failed to delete message: " + error.message);
      }
    }
  };

  return (
    <div className={`flex ${chatClassName} mb-2 group`}>
      <div className="relative ">
        {/* Message Bubble */}
        <div
          className={`max-w-full p-3 px-4 rounded-2xl text-sm shadow-sm transition-all
            ${bubbleBgColor}
            ${fromMe ? "rounded-tr-none" : "rounded-tl-none"}
          `}
        >
          <p className="wrap-break-words whitespace-pre-wrap">{message.message}</p>
          <div className="text-[10px] opacity-70 mt-1 flex items-center justify-end gap-1">
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}

            {/* Show ticks only for messages I sent */}
            {fromMe && (
              <span>
                {message.shouldSeen ? (
                  <CheckCheck size={14} className="text-blue-200" />
                ) : (
                  <Check size={14} className="text-white/60" />
                )}
              </span>
            )}

            
          </div>
          
        </div>

        {/* Three-dot menu button - only for my messages */}
        {fromMe && (
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="absolute -right-1 top-11 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded"
          >
            <MoreVertical size={16} className="text-gray-100!" />
          </button>
        )}

        {/* Delete menu dropdown */}
        {showMenu && fromMe && (
          <div className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10 overflow-hidden">
            <button
              onClick={handleDelete}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors w-full disabled:opacity-50"
            >
              <Trash2 size={16} />
              {loading ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default MessageBubble;

// import useAuthStore from "../../store/useAuthStore";
// import { Check, CheckCheck } from "lucide-react"; 

// const MessageBubble = ({ message }) => {
//     const { authUser } = useAuthStore();
//     const fromMe = message.senderId === authUser._id;
//     const chatClassName = fromMe ? "justify-end" : "justify-start";
//     const bubbleBgColor = fromMe ? "bg-primary-blue text-white" : "bg-white dark:bg-gray-800";

//     return (
//         <div className={`flex ${chatClassName} mb-2`}>
//             <div className={`max-w-[75%] p-3 px-4 rounded-2xl text-sm shadow-sm transition-all
//                 ${bubbleBgColor}
//                 ${fromMe ? "rounded-tr-none" : "rounded-tl-none"}
//             `}>
//                 {message.message}
//                 <div className='text-[10px] opacity-70 mt-1 flex items-center justify-end gap-1'>
//                     {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    
//                     {/* Show ticks only for messages I sent */}
//                     {fromMe && (
//                         <span>
//                             {message.shouldSeen ? (
//                                 <CheckCheck size={14} className="text-blue-200" />
//                             ) : (
//                                 <Check size={14} className="text-white/60" />
//                             )}
//                         </span>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MessageBubble;