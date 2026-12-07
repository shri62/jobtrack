const express = require('express');
const router = express.Router();

const protect = require('../middleware/auth');
const {
  getSearches,
  createSearch,
  getSearch,
  updateSearch,
  deleteSearch,
} = require('../controllers/jobSearchController');
const applicationRoutes = require('./applicationRoutes');

// every route in this file (and the nested ones) needs login
router.use(protect);

// /api/searches
router.route('/').get(getSearches).post(createSearch);

// /api/searches/:id
router.route('/:id').get(getSearch).put(updateSearch).delete(deleteSearch);

// nested /api/searches/:searchId/applications
router.use('/:searchId/applications', applicationRoutes);

module.exports = router;
