//manages the connection - keeps the socket alive across refreshes.

import { createContext, useState, useEffect, useContext } from "react";
import useAuthStore from "../store/useAuthStore";
import io from "socket.io-client";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const SocketContext = createContext();

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocketContext must be used within SocketContextProvider");
  }
  return context;
};

export const SocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const { authUser } = useAuthStore();

  useEffect(() => {
    if (authUser) {
      // Create socket connection
      const newSocket = io(API_BASE_URL, {
        query: { userId: authUser._id },
        transports: ['websocket', 'polling'],
      });

      // Connection successful
      newSocket.on("connect", () => {
        console.log("Socket connected:", newSocket.id);
      });

      // Listen for online users
      newSocket.on("getOnlineUsers", (users) => {
        console.log("📡 Online users updated:", users);
        setOnlineUsers(users);
      });

      // Connection error
      newSocket.on("connect_error", (error) => {
        console.error("Socket connection error:", error);
      });

      // Disconnection
      newSocket.on("disconnect", (reason) => {
        console.log("🔌 Socket disconnected:", reason);
      });

      setSocket(newSocket);

      // Cleanup on unmount or when authUser changes
      return () => {
        console.log("Closing socket connection");
        newSocket.close();
      };
    } else {
      // User logged out, close existing socket
      if (socket) {
        socket.close();
        setSocket(null);
      }
      setOnlineUsers([]);
    }
  }, [authUser]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContext;


// import { createContext, useState, useEffect, useContext } from "react";
// import useAuthStore from "../store/useAuthStore";
// import io from "socket.io-client";

// const SocketContext = createContext();

// export const useSocketContext = () => useContext(SocketContext);

// export const SocketContextProvider = ({ children }) => {
// 	const [socket, setSocket] = useState(null);
// 	const [onlineUsers, setOnlineUsers] = useState([]);
// 	const { authUser } = useAuthStore();

// 	useEffect(() => {
// 		if (authUser) {
// 			const socket = io("http://localhost:5000", {
// 				query: { userId: authUser._id },
// 			});

// 			setSocket(socket);

// 			socket.on("getOnlineUsers", (users) => {
// 				setOnlineUsers(users);
// 			});

// 			return () => socket.close();
// 		} else {
// 			if (socket) {
// 				socket.close();
// 				setSocket(null);
// 			}
// 		}
// 	}, [authUser]);

// 	return (
// 		<SocketContext.Provider value={{ socket, onlineUsers }}>
// 			{children}
// 		</SocketContext.Provider>
// 	);
// };

// export default SocketContext;