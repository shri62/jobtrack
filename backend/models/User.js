// bring in the tools 
const mongoose = require('mongoose'); // talks to MongoDB
const bcrypt = require('bcrypt.js'); //scrambles password

// the shape and rules for user 
const userSchema = new.mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true, // remove extra spaces
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true, // no two users with same email
            trim: true,
            lowecase: true, // save as lowercase
            match: [/^\S+@\S+\.\S+$/, 'Please use a valid email'],
        }
    }
)