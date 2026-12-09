// Load secrets from the .env file (must be first)
require ('dotenv') .config();
//Bring in the tools we installed
const express = require('express'); // builds the server
const cors = require('cors') // lets React talk to this server
const connectDB = require('./config/db'); // database connection
const userRoutes = require('./routes/userRoutes');
const jobSearchRoutes = require('./routes/jobSearchRoutes'); // job search + application routes


//create the server 
const app = express();
// Middleware: runs on every request before the routes
app.use(cors({ origin: (process.env.CLIENT_URL || '').trim() })); // allow only my React app, trim removes hidden spaces and line breaks

app.use(express.json());// read JSON from the request body
//Test route: visit http://localhost:3000/ to check the server works

app.get('/', (req, res) =>{
    res.json({ message : 'JobTrack API is running'});
});
//// All user URLs start with /api/users
app.use('/api/users', userRoutes);

// all job search URLs start with /api/searches
app.use('/api/searches', jobSearchRoutes);

// any other URL: not found
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});



//Choose the port and start listening for requests
const PORT = process.env.PORT || 3000; // use .env port, 3000
connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on the port ${PORT}`));
});