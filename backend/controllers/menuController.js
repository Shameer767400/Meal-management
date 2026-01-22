const Menu = require('../models/Menu');

const getMenus = async (req, res) => {
    try {
        const { date } = req.query;
        let query = {};
        
        if (date) {
            const queryDate = new Date(date);
            const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
            const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));
            query.date = { $gte: startOfDay, $lte: endOfDay };
        }

        const menus = await Menu.find(query).sort({ date: 1, mealType: 1 });
        res.json(menus);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const createMenu = async (req, res) => {
    const { date, mealType, items, isVegetarian } = req.body;

    try {
        const newMenu = await Menu.create({
            date,
            mealType,
            items,
            isVegetarian
        });
        res.status(201).json(newMenu);
    } catch (error) {
        res.status(400).json({ message: 'Invalid menu data', error: error.message });
    }
};

const deleteMenu = async (req, res) => {
    try {
        const menu = await Menu.findById(req.params.id);

        if (menu) {
            await menu.deleteOne();
            res.json({ message: 'Menu removed' });
        } else {
            res.status(404).json({ message: 'Menu not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getMenus,
    createMenu,
    deleteMenu
};
