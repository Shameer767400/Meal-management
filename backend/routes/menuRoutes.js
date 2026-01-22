const express = require('express');
const router = express.Router();
const { getMenus, createMenu, deleteMenu } = require('../controllers/menuController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', protect, getMenus);
router.post('/', protect, admin, createMenu);
router.delete('/:id', protect, admin, deleteMenu);

module.exports = router;
