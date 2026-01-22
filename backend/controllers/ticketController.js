const Ticket = require('../models/Ticket');

const createTicket = async (req, res) => {
    const { category, subCategory, urgency, description, imageUrl } = req.body;

    try {
        const ticket = await Ticket.create({
            user: req.user._id,
            category,
            subCategory,
            urgency,
            description,
            imageUrl
        });
        res.status(201).json(ticket);
    } catch (error) {
        res.status(400).json({ message: 'Invalid ticket data', error: error.message });
    }
};

const getMyTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({}).populate('user', 'name').sort({ createdAt: -1 });
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const updateTicketStatus = async (req, res) => {
    const { status, adminComment } = req.body;

    try {
        const ticket = await Ticket.findById(req.params.id);

        if (ticket) {
            ticket.status = status || ticket.status;
            ticket.adminComment = adminComment || ticket.adminComment;

            const updatedTicket = await ticket.save();
            res.json(updatedTicket);
        } else {
            res.status(404).json({ message: 'Ticket not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    createTicket,
    getMyTickets,
    getAllTickets,
    updateTicketStatus
};
