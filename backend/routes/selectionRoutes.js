const express = require('express');
const router = express.Router();
const { createSelection, getMySelections, getAllSelections } = require('../controllers/selectionController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createSelection);
router.get('/my', protect, getMySelections);
router.get('/', protect, admin, getAllSelections);

module.exports = router;
