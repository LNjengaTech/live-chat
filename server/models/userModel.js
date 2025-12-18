const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true, // This ensures no two people have the same name
        minlength: 3,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    profilePic: {
        type: String,
        default: "",
    },
}, { timestamps: true }); // Automatically adds 'createdAt' and 'updatedAt'

const User = mongoose.model("User", userSchema);

module.exports = User;