const mongoose = require('mongoose');

const selectionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    menu: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Menu',
        required: true
    },
    selectedItems: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

selectionSchema.index({ user: 1, menu: 1 }, { unique: true });

module.exports = mongoose.model('Selection', selectionSchema);
