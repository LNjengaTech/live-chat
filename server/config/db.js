const mongoose = require('mongoose');
const colors = require('colors');


const connectToMongoDB = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("Connected to MongoDB".green.bold);
	} catch (error) {
		console.log("Error connecting to MongoDB", error.message);
	}
};

module.exports = connectToMongoDB;