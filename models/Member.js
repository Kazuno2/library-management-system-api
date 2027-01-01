
const mongoose = require("mongoose");

// Define the structure of a Member
const memberSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Member name is required"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "Email address is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please provide a valid email address"
            ]
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true
        }
    },
    {
        timestamps: true
    }
);

// Create the Member model
const Member = mongoose.model("Member", memberSchema);

module.exports = Member;
