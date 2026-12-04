// Bring in mongoose, the tool that talks to MongoDB
const mongoose = require('mongoose');
// a function that connects to database

   // Wait until the connection is made, using the string from .env
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected:${ conn.connection.host}`);
         // If it fails, show why and stop the app
    } catch (error) {
        console.error(`MongoDB connection failed: ${error.message}`);
        process.exit(1);
    }
};
// Share this function so server.js can use it
module.exports = connectDB;