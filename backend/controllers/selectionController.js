const Selection = require('../models/Selection');
const Menu = require('../models/Menu');

const isBookingAllowed = (mealType, menuDateString) => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    const menuDate = new Date(menuDateString);
    const menuDateStart = new Date(menuDate.setHours(0,0,0,0));
    
    const todayStart = new Date();
    todayStart.setHours(0,0,0,0);
    
    const tomorrowStart = new Date(todayStart);
    tomorrowStart.setDate(tomorrowStart.getDate() + 1);

    if (mealType === 'Breakfast') {
        if (menuDateStart.getTime() !== tomorrowStart.getTime()) {
            return { allowed: false, message: 'Breakfast can only be booked the previous night.' };
        }
        if (currentHour === 20 || (currentHour === 21 && currentMinute <= 30)) {
            return { allowed: true };
        }
        return { allowed: false, message: 'Breakfast booking allowed only between 8:00 PM - 9:30 PM.' };
    }

    if (menuDateStart.getTime() !== todayStart.getTime()) {
        return { allowed: false, message: 'Lunch/Dinner can only be booked on the same day.' };
    }

    if (mealType === 'Lunch') {
        if (currentHour === 8 || (currentHour === 9 && currentMinute <= 30)) {
             return { allowed: true };
        }
        return { allowed: false, message: 'Lunch booking allowed only between 8:00 AM - 9:30 AM.' };
    }

    if (mealType === 'Dinner') {
        const totalMinutes = currentHour * 60 + currentMinute;
        const startMinutes = 11 * 60 + 30; // 690
        const endMinutes = 14 * 60; // 840
        
        if (totalMinutes >= startMinutes && totalMinutes <= endMinutes) {
             return { allowed: true };
        }
        return { allowed: false, message: 'Dinner booking allowed only between 11:30 AM - 2:00 PM.' };
    }

    return { allowed: false, message: 'Invalid meal type' };
};

const createSelection = async (req, res) => {
    const { menuId, selectedItems } = req.body;

    try {
        const menu = await Menu.findById(menuId);
        if (!menu) {
            return res.status(404).json({ message: 'Menu not found' });
        }

        const validation = isBookingAllowed(menu.mealType, menu.date);
        
        if (!validation.allowed) {
            return res.status(400).json({ message: validation.message });
        }

        const selection = await Selection.create({
            user: req.user._id,
            menu: menuId,
            selectedItems
        });

        res.status(201).json(selection);
    } catch (error) {
        if (error.code === 11000) {
             res.status(400).json({ message: 'You have already booked this meal.' });
        } else {
            res.status(400).json({ message: 'Invalid data', error: error.message });
        }
    }
};

const getMySelections = async (req, res) => {
    try {
        const selections = await Selection.find({ user: req.user._id }).populate('menu');
        res.json(selections);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getAllSelections = async (req, res) => {
    try {
        const selections = await Selection.find({}).populate('menu').populate('user', 'name email');
        res.json(selections);
    } catch (error) {
         res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    createSelection,
    getMySelections,
    getAllSelections
};
