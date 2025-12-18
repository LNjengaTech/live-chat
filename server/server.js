const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const colors = require('colors');
const connectToMongoDB = require('./config/db.js');

const authRoutes = require('./routes/auth.routes.js');
const messageRoutes = require('./routes/message.routes.js');
const userRoutes = require('./routes/user.routes.js');

const { app, server } = require("./socket/socket");

//const app = express(); declared and exported from the socket.js file to use the same server for socket.io

dotenv.config();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,               //allow cookies to be sent
}));

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use(express.json()); //to parse incoming requests with JSON payloads(req.body)
app.use(cookieParser()); //to parse cookies for authentication

//routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);


const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
	connectToMongoDB();
	console.log(`🚀 Server Running on port ${PORT}`);
});