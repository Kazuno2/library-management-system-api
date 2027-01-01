
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(express.json());

// Book routes
app.use("/api/books", bookRoutes);

// Member routes
app.use("/api/members", memberRoutes);

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the Library Management System API!"
    });
});

// Unknown routes & error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect to database, then start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
