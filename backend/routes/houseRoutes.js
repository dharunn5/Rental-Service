const express = require('express');
const House = require('../models/House');
const router = express.Router();

// Create House
router.post('/houses', async (req, res) => {
    try {
        const { name, price, location, description, image, contact, interiorImages } = req.body;
        const newHouse = new House({ name, price, location, description, image, contact, interiorImages });
        await newHouse.save();
        res.status(201).json(newHouse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all Houses
router.get('/houses', async (req, res) => {
    try {
        const houses = await House.find();
        res.status(200).json(houses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get a Single House by ID
router.get('/houses/:id', async (req, res) => {
    try {
        const house = await House.findById(req.params.id);
        if (!house) {
            return res.status(404).json({ message: 'House not found' });
        }
        res.status(200).json(house);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update House
router.put('/houses/:id', async (req, res) => {
    try {
        const { name, price, location, description, image, contact, interiorImages } = req.body;
        const updatedHouse = await House.findByIdAndUpdate(
            req.params.id,
            { name, price, location, description, image, contact, interiorImages },
            { new: true }
        );
        if (!updatedHouse) {
            return res.status(404).json({ message: 'House not found' });
        }
        res.status(200).json(updatedHouse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete House
router.delete('/houses/:id', async (req, res) => {
    try {
        const deletedHouse = await House.findByIdAndDelete(req.params.id);
        if (!deletedHouse) {
            return res.status(404).json({ message: 'House not found' });
        }
        res.status(200).json({ message: 'House deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;