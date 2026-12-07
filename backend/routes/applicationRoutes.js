const express = require('express');

// mergeParams: true lets this router read :searchId from the parent URL
const router = express.Router({ mergeParams: true });

const {
  getApplications,
  createApplication,
  getApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

// paths here are added after /api/searches/:searchId/applications
router.route('/').get(getApplications).post(createApplication);
router.route('/:id').get(getApplication).put(updateApplication).delete(deleteApplication);

module.exports = router;
