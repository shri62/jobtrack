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

        position: {
            type: String,
            required: [true, 'postion is required'],
            trim: true,
        },

        description: {
            type: String,
            trim: true,
            default:'', // notes: interview monday 10 am
                    },
         
           jobUrl: {
            type: String, 
            trim: true, 
            default: '', //link to the job posting
           },       
           
           status: {
            type: String,
            enum: { values: STATUSES, message: '{VALUE} is not a valid status' },
            default: 'Wishlist', // starting new applications here
           },

           // the job search this application belongs to
           jobSearch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'JobSearch',
            required: true,
           },

           // the user who owns it
           owner: {
             type: mongoose.Schema.Types.ObjectId,
             ref: 'User',
             required: true,
           },

    },
    { timestamps: true }
);

//make the model and share it 
module.exports = mongoose.model('Application', applicationSchema);