// brin in express to make a mini router 
const express = require('express');
const router = express.Router();

// bring in the controller function (the work)
const { registerUser, loginUser, getMe } = require('../controllers/userController');

// bring in the middleware, login check,
const protect = require('../middleware/auth');


//URL functionn
router.post('/register', registerUser); //anyone can sign up
router.post('/login', loginUser); // anyone can login
router.get('/me', protect, getMe); // only people that are loggedin

//share the router so server.js use it
module.exports = router;