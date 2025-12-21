const { Server } = require("socket.io");
const http = require("http");
const express = require("express");
const Message = require("../models/messageModel");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
	cors: {
		origin: [process.env.CLIENT_URL || "http://localhost:3000"],
		methods: ["GET", "POST"],
		credentials: true //important for cookies/sessions
	},
});

//helper to get socket ID
const userSocketMap = {}; // {userId: socketId}

const getReceiverSocketId = (receiverId) => {
	return userSocketMap[receiverId];
};

io.on("connection", (socket) => {
	console.log("a user connected", socket.id);

	const userId = socket.handshake.query.userId;
	if (userId && userId !== "undefined") {
		userSocketMap[userId] = socket.id;
	}
	//send list of online users to all clients
	io.emit("getOnlineUsers", Object.keys(userSocketMap));


	//telling the server"I'm now looking at Lonnex's messages, so mark them as read."
	socket.on("markMessagesAsRead", async ({ conversationId, userId }) => {
    try {
        // Update all messages in this conversation where current user is the receiver
        await Message.updateMany(
            { senderId: conversationId, receiverId: userId, shouldSeen: false },
            { $set: { shouldSeen: true } }
        );

        //tell the original sender that their messages were seen
        const senderSocketId = getReceiverSocketId(conversationId);
        if (senderSocketId) {
            io.to(senderSocketId).emit("messagesRead", { conversationId: userId });
        }
    } catch (error) {
        console.log("Error in markMessagesAsRead:", error);
    }
	});


	socket.on("disconnect", () => {
		console.log("user disconnected", socket.id);
		delete userSocketMap[userId];
		io.emit("getOnlineUsers", Object.keys(userSocketMap));
	});
});

module.exports = { app, io, server, getReceiverSocketId };

