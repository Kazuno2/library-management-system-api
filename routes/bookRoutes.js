
const express = require("express");
const router = express.Router();

const {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

// POST /api/books - Create a book
router.post("/", createBook);

// GET /api/books - Get all books
router.get("/", getAllBooks);

// GET /api/books/:id - Get one book
router.get("/:id", getBookById);

// PUT /api/books/:id - Update a book
router.put("/:id", updateBook);

// DELETE /api/books/:id - Delete a book
router.delete("/:id", deleteBook);

module.exports = router;
