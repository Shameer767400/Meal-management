const express = require('express');
const router = express.Router();
const { createTicket, getMyTickets, getAllTickets, updateTicketStatus } = require('../controllers/ticketController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createTicket);
router.get('/my', protect, getMyTickets);
router.get('/', protect, admin, getAllTickets);
router.put('/:id', protect, admin, updateTicketStatus);

module.exports = router;
