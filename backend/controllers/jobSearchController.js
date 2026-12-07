//bring in the models and the ownership helper
const JobSearch = require('../models/JobSearch');
const Application = require('../models/Application');
const { findOwnedSearch } = require('../utils/ownership');

// helper: send the right error response
const sendError = (res, error, label) => {
  console.error(`${label} error:`, error); // real reason, for me in the terminal
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message }); // a model rule failed
  }
  res.status(500).json({ message: 'Server error' });
};

// GET /api/searches → all MY job searches (newest first)
const getSearches = async (req, res) => {
  try {
    // Only find job searches where owner = the logged-in user
    const searches = await JobSearch.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(searches);
  } catch (error) {
    sendError(res, error, 'Get searches');
  }
};