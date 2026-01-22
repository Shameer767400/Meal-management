const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    mealType: {
        type: String,
        enum: ['Breakfast', 'Lunch', 'Dinner'],
        required: true
    },
    items: [{
        type: String,
        required: true
    }],
    isVegetarian: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

menuSchema.index({ date: 1, mealType: 1 }, { unique: true });

module.exports = mongoose.model('Menu', menuSchema);
