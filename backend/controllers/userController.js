//bring in tools
const jwt = require('jsonwebtoken');
const User = require('../models/User');

//make a token that holds the user's ID, valid for 7 days
const signToken = (user) =>
    jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });



//register: POST/api/users/register
const registerUser = async (req, res) => {
  try {
    // take name, email and password from what React sent
    const { name, email, password } = req.body;

    // all three are needed
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    // stop if this email is already registered
    const existing = await User.findOne({ email: String(email).toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'Email is already registered' });
    }

    //create the user (the pre-save hook hashes the password)
    const user = await User.create({ name, email, password });

    // send back a token and the user (password removed by toJSON)
    res.status(201).json({ token: signToken(user), user });
  } catch (error) {
    // rule broken in the model, e.g. bad email or short password
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// LOGIN: POST /api/users/login
const loginUser = async (req, res) => {
  try {
    // take email and password from what React sent
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // find the user by email
    const user = await User.findOne({ email: String(email).toLowerCase() });

    // no user, or wrong password? Same message for both
    if (!user || !(await user.isCorrectPassword(String(password)))) {
      return res.status(401).json({ message: 'Incorrect email or password' });
    }

    // correct: send back a token and the user
    res.json({ token: signToken(user), user });
  } catch (error) {
    console.error('Login error:', error); // show the real reason in the terminal
    res.status(500).json({ message: 'Server error' });
  }
};

// GET MY PROFILE: GET /api/users/me (needs login)
const getMe = (req, res) => {
  // protect middleware already found the user and put it in req.user
  res.json(req.user);
};

// Share all three so the routes file can use them
module.exports = { registerUser, loginUser, getMe };