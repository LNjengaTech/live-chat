const User = require("../models/userModel");

const getUsersForSidebar = async (req, res) => {
	try {
		const loggedInUserId = req.user._id;

		// Find every user except the one currently logged in
		const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

		res.status(200).json(filteredUsers);
	} catch (error) {
		console.error("Error in getUsersForSidebar: ", error.message);
		res.status(500).json({ error: "Internal server error" });
	}
};

module.exports = { getUsersForSidebar };