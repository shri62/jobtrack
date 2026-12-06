// bring in mongoose
const mongoose = require('mongoose');

// the pic for job search
const jobSearchSchema = new.mongoose.Schema(
    {
        name: {

       type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name must be 100 Characters or less'],
        },

        discription: {
            type: String,
            trim: true,
            default: '',        // empty if the user leaves it blanck
            maxlength: [500, 'Description must be 500 characters or less'],
        },
        


    }


)