import { useState } from "react";
import { Send } from "lucide-react";
import useSendMessage from "../../hooks/useSendMessage";

const MessageInput = () => {
  const [message, setMessage] = useState("");
  const { loading, sendMessage } = useSendMessage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      await sendMessage(message);
      setMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <form className="px-4 my-3" onSubmit={handleSubmit}>
      <div className="w-full relative">
        <input
          type="text"
          className="w-full py-3 px-5 pr-12 rounded-3xl bg-white dark:bg-gray-800 outline-none border border-gray-200 dark:border-gray-700 shadow-sm text-sm focus:ring-2 focus:ring-primary-blue transition-all"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          className="absolute inset-y-0 end-0 flex items-center pe-4 text-primary-blue hover:scale-110 transition-transform disabled:opacity-50"
          disabled={loading}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-primary-blue border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send size={20} />
          )}
        </button>
      </div>
    </form>
  );
};

export default MessageInput;

// import { useState } from "react";
// import { Send } from "lucide-react";
// import useSendMessage from "../../hooks/useSendMessage";

// const MessageInput = () => {
// 	const [message, setMessage] = useState("");
// 	const { loading, sendMessage } = useSendMessage();

// 	const handleSubmit = async (e) => {
// 		e.preventDefault();
// 		if (!message.trim()) return;

// 		await sendMessage(message);
// 		setMessage(""); // Clear the input after sending
// 	};

// 	return (
// 		<form className='px-4 my-3' onSubmit={handleSubmit}>
// 			<div className='w-full relative'>
// 				<input
// 					type='text'
// 					className='w-full py-3 px-5 pr-12 rounded-3xl bg-white dark:bg-gray-800 outline-none border border-gray-200 dark:border-gray-700 shadow-sm text-sm focus:ring-2 focus:ring-primary-blue transition-all'
// 					placeholder='Type a message...'
// 					value={message}
// 					onChange={(e) => setMessage(e.target.value)}
// 				/>
// 				<button 
// 					type='submit' 
// 					className='absolute inset-y-0 end-0 flex items-center pe-4 text-primary-blue hover:scale-110 transition-transform disabled:opacity-50'
// 					disabled={loading}
// 				>
// 					{loading ? <div className='loading loading-spinner'></div> : <Send size={20} />}
// 				</button>
// 			</div>
// 		</form>
// 	);
// };

// export default MessageInput;