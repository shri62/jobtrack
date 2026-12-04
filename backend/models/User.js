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
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at lease 6 characters'],

        },
    },
    { timestamps: true } // add createdAt and updatedAT
);

// pre save hook,scramble the password before saving
userSchema.pre('save', async function () {
    if(!this.isModified('password')) return; // only if new passowrd or changing password
    this.password = await bcrypt.hash(this.password, 10);
});
// check a password against the saved one 
userSchema.methods.isCorrectPassword = function (password) {
    return.bcrypt.comapare(password, this.password);
};

//never send the password back in responses 

userSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.password;
        return ret;
    },
});

module.exports = mongoose.model('User', userSchema);
