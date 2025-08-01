const express = require('express')
const path = require('path');
const { upload } = require('../multer');
const ErrorHandler = require('../utils/ErrorHandler');
const User = require('../models/user.model');
const router= express.Router();

router.post('/create-user', upload.single("avatar"), async(req, res, next) => {
    try {
        console.log('Request received:', req.body);
        const {name, email, password} = req.body;
        const userEmail = await User.findOne({email});
        
        if(userEmail){
            console.log('User already exists');
            return next(new ErrorHandler("User already exists", 400))
        }
        
        if(!req.file) {
            console.log('No avatar file uploaded');
            return next(new ErrorHandler("Please upload an avatar", 400))
        }
        
        console.log('File uploaded:', req.file);
        const filename = req.file.filename;
        const fileUrl = `/uploads/${filename}`;
        
        const newUser = await User.create({
            name,
            email,
            password,
            avatar: {
                public_id: filename,
                url: fileUrl
            }
        });
        
        const sendToken = require('../utils/jwtToken');

        sendToken(newUser, 201, res);
    } catch (error) {
        console.error('Error creating user:', error);
        return next(new ErrorHandler(error.message, 500));
    }
})
module.exports = router;