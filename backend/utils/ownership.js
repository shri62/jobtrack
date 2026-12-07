// Bring in the tools
const mongoose = require('mongoose');
const JobSearch = require('../models/JobSearch');

// find a job search AND make sure the logged-in user owns it.
// returns the job search if allowed.
// if not allowed, it sends the error response and returns null.
const findOwnedSearch = async (searchId, userId, res) => {
  // is the id in the right format? (MongoDB ids are 24 characters)
  if (!mongoose.isValidObjectId(searchId)) {
    res.status(400).json({ message: 'Invalid job search id' });
    return null;
  }

  // does this job search exist?
  const search = await JobSearch.findById(searchId);
  if (!search) {
    res.status(404).json({ message: 'Job search not found' });
    return null;
  }

  //  is the logged-in user the owner?
  if (search.owner.toString() !== userId.toString()) {
    res.status(403).json({ message: 'Forbidden: you do not own this job search' });
    return null;
  }

  // 4. All checks passed
  return search;
};

// Share it with the controllers
module.exports = { findOwnedSearch };
