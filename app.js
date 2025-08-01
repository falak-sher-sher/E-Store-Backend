const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const cors = require('cors');
const ErrorHandler = require('./utils/ErrorHandler');
const errorMiddleware = require('./middleware/error');

// Load environment variables
if(process.env.NODE_ENV !== 'production'){
    require("dotenv").config({
        path:"Backend/config/.env"
    });
}

// Database connection
mongoose.connect('mongodb://127.0.0.1:27017/eshop')
    .then(() => {
        console.log('Database connected successfully');
    })
    .catch((err) => {
        console.log('Error connecting to database:', err.message);
    });

// Middleware
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/", express.static("uploads"));
app.use(cors({
    origin: true, // Allow requests from any origin
    credentials: true
}));

// Import routes
const user = require('./controllers/user.controller');

// API routes
app.use('/api/v1/user', user);

// Error handling
app.use(errorMiddleware);
module.exports = app