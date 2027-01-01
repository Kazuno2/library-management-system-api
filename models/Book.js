
const mongoose = require("mongoose");

// Define the structure of a Book
const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Book title is required"],
            trim: true
        },

        author: {
            type: String,
            required: [true, "Author name is required"],
            trim: true
        },

        isbn: {
            type: String,
            required: [true, "ISBN is required"],
            unique: true,
            trim: true
        },

        publishedYear: {
            type: Number,
            required: [true, "Published year is required"],
            min: [0, "Published year cannot be negative"],
            max: [
                new Date().getFullYear(),
                "Published year cannot be in the future"
            ]
        },

        availability: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Create the Book model
const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
