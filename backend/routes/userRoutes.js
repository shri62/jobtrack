// brin in express to make a mini router 
const express = require('express');
const router = express.Router();

// bring in the controller function (the work)
const { rigisterUser, loginUser, getMe } = require('../controllers/userControllers');

// bring in the middleware, login check,
const protect = require('../middleware/auth');
const { registerUser } = require('../controllers/userController');

//URL functionn
router.post('/rigister', registerUser); //anyone can sign up
router.post('/login', loginUser); // anyone can login
router.get('/me', protect, getme); // only people that are loggedin

//share the router so server.js use it
module.exports = router;