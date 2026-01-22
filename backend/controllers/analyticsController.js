const Selection = require('../models/Selection');
const User = require('../models/User');

const getAnalytics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'student' });
        const { date } = req.query;
        let matchStage = {};

        if (date) {
            const queryDate = new Date(date);
            const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
            const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));
            matchStage = { createdAt: { $gte: startOfDay, $lte: endOfDay } };
        }

        const itemStats = await Selection.aggregate([
            { $match: matchStage },
            { $unwind: '$selectedItems' },
            {
                $group: {
                    _id: '$selectedItems',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]);

        const totalSelections = await Selection.countDocuments(matchStage);

        res.json({
            totalUsers,
            totalSelections,
            itemStats
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getAnalytics
};
