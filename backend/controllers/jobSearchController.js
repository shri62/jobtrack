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


//POST/api/searches, that creats job search
const createSearch = async (req, res) => {
  try {
    const { name, description } = req.body;
    // owner comes from the token, NOT from the user's request
    const search = await JobSearch.create({ name, description, owner: req.user._id });
    res.status(201).json(search);
  } catch (errior) {
    sendError(res, error, 'Create search');
  }
};

// GET /api/searches/:id → one job search (owner only)
const getSearch = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.id, req.user._id, res);
    if (!search) return; // the helper already sent 400, 404 or 403
    res.json(search);
  } catch (error) {
    sendError(res, error, 'Get search');
  }
};

// PUT /api/searches/:id → update a job search (owner only)
const updateSearch = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.id, req.user._id, res);
    if (!search) return;

    // only change the fields that were sent
    const { name, description } = req.body;
    if (name !== undefined) search.name = name;
    if (description !== undefined) search.description = description;

    const updated = await search.save(); // save() runs the model rules again
    res.json(updated);
  } catch (error) {
    sendError(res, error, 'Update search');
  }
};

// ELETE /api/searches/:id ,  delete a job search and its applications (owner only)
const deleteSearch = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.id, req.user._id, res);
    if (!search) return;

    // delete its applications first, so none are left behind
    await Application.deleteMany({ jobSearch: search._id });
    await search.deleteOne();
    res.json({ message: 'Job search and its applications deleted' });
  } catch (error) {
    sendError(res, error, 'Delete search');
  }
};

module.exports = { getSearches, createSearch, getSearch, updateSearch, deleteSearch };