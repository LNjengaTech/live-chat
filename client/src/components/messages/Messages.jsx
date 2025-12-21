//this comp loops through the messages fetched by the useGetMessage hook displayings each message in the chat window.

import { useEffect, useRef } from "react";
import useGetMessages from "../../hooks/useGetMessages";
import MessageBubble from "./MessageBubble";
import useListenMessages from "../../hooks/useListenMessages";

const Messages = () => {
    // 1. ALL HOOKS MUST BE AT THE TOP
    const { messages, loading } = useGetMessages();
    useListenMessages(); 
    const lastMessageRef = useRef();

    // 2. Scrolling logic
    useEffect(() => {
        setTimeout(() => {
            lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }, [messages]);

    const safeMessages = Array.isArray(messages) ? messages : [];

    // 3. Conditional rendering happens AFTER hooks
    return (
        <div className='px-4 flex-1 overflow-auto py-4 space-y-4'>
            {loading && <div className="text-center opacity-50">Loading chat...</div>}

            {!loading && safeMessages.length > 0 &&
                safeMessages.map((message) => (
                    <div key={message._id} ref={lastMessageRef}>
                        <MessageBubble message={message} />
                    </div>
                ))}

            {!loading && safeMessages.length === 0 && (
                <p className='text-center opacity-50 mt-10 text-sm'>
                    Send a message to start the conversation!
                </p>
            )}
        </div>
    );
};

export default Messages;