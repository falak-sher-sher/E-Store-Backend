const app = require('./app');

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.log('UNCAUGHT EXCEPTION:', err.message);
    console.log('Shutting down the server due to uncaught exception');
    process.exit(1);
});

// Load environment variables if not in production
if(process.env.NODE_ENV !== "production"){
    require("dotenv").config({
        path: "Backend/config/.env"
    });
}

// Start the server
const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.log('UNHANDLED REJECTION:', err.message);
    console.log('Shutting down the server due to unhandled promise rejection');
    server.close(() => {
        process.exit(1);
    });
});
