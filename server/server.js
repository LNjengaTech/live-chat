const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const colors = require('colors');
const connectToMongoDB = require('./config/db.js');

const authRoutes = require('./routes/auth.routes.js');
const messageRoutes = require('./routes/message.routes.js');
const userRoutes = require('./routes/user.routes.js');

const { app, server } = require("./socket/socket");

//const app = express(); declared and exported from the socket.js file to use the same server for socket.io.

dotenv.config();



// Middleware
app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use(express.json()); // To parse incoming requests with JSON payloads (from req.body)
app.use(cookieParser()); // To parse cookies for authentication

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);



const PORT = process.env.PORT || 5000;
connectToMongoDB();
app.listen(PORT, '0.0.0.0', ()=>{console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.green.bold)} )