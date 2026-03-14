const mongoose = require('mongoose');

const houseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        default: '',
    },
    contact: {
        type: String,
        required: true,
    },
    interiorImages: {
        type: [String],
        default: [],
    },
});

const House = mongoose.model('House', houseSchema);
module.exports = House;
