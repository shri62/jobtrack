// Bring in the tools
const mongoose = require('mongoose');
const Application = require('../models/Application');
const { findOwnedSearch } = require('../utils/ownership');

// send the right error response
const sendError = (res, error, label) => {
  console.error(`${label} error:`, error);
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }
  res.status(500).json({ message: 'Server error' });
};

//  find ONE application that belongs to this job search
const findApplication = async (searchId, applicationId, res) => {
  if (!mongoose.isValidObjectId(applicationId)) {
    res.status(400).json({ message: 'Invalid application id' });
    return null;
  }
  // Must match BOTH the application id AND the job search
  const application = await Application.findOne({ _id: applicationId, jobSearch: searchId });
  if (!application) {
    res.status(404).json({ message: 'Application not found' });
    return null;
  }
  return application;
};

// GET /api/searches/:searchId/applications , all applications in my job search
const getApplications = async (req, res) => {
  try {
    //  check I own the PARENT job search
    const search = await findOwnedSearch(req.params.searchId, req.user._id, res);
    if (!search) return;

    //  get its applications
    const applications = await Application.find({ jobSearch: search._id }).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    sendError(res, error, 'Get applications');
  }
};

// POST /api/searches/:searchId/applications ,add an application
const createApplication = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.searchId, req.user._id, res);
    if (!search) return;

    const { company, position, description, jobUrl, status } = req.body;
    const application = await Application.create({
      company,
      position,
      description,
      jobUrl,
      status,                // if empty, the model uses 'Wishlist'
      jobSearch: search._id, // link to the parent job search
      owner: req.user._id,   // from the token
    });
    res.status(201).json(application);
  } catch (error) {
    sendError(res, error, 'Create application');
  }
};

// GET /api/searches/:searchId/applications/:id , one application
const getApplication = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.searchId, req.user._id, res);
    if (!search) return;

    const application = await findApplication(search._id, req.params.id, res);
    if (!application) return;
    res.json(application);
  } catch (error) {
    sendError(res, error, 'Get application');
  }
};

// PUT /api/searches/:searchId/applications/:id , edit or move to a new stage
const updateApplication = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.searchId, req.user._id, res);
    if (!search) return;

    const application = await findApplication(search._id, req.params.id, res);
    if (!application) return;

    // Only these fields can be changed, and only if they were sent
    const fields = ['company', 'position', 'description', 'jobUrl', 'status'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) application[field] = req.body[field];
    });

    const updated = await application.save(); // checks the status enum again
    res.json(updated);
  } catch (error) {
    sendError(res, error, 'Update application');
  }
};

// DELETE /api/searches/:searchId/applications/:id , delete an application
const deleteApplication = async (req, res) => {
  try {
    const search = await findOwnedSearch(req.params.searchId, req.user._id, res);
    if (!search) return;

    const application = await findApplication(search._id, req.params.id, res);
    if (!application) return;

    await application.deleteOne();
    res.json({ message: 'Application deleted' });
  } catch (error) {
    sendError(res, error, 'Delete application');
  }
};

module.exports = {
  getApplications,
  createApplication,
  getApplication,
  updateApplication,
  deleteApplication,
};
