// bring in moongose
const mongoose = require ('mongoose');

// the allow stages 
const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

// the pic of our job application (our task)
const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String, 
            required: [true, 'Company is required'],
            trim: true,
        },

        postion: {
            type: String,
            required: [true, 'postion is required'],
            trim: true,
        },

        
    }
)