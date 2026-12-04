const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// Get latest 5 feedbacks
router.get('/', async (req, res) => {
    try {
        const feedbacks = await Feedback.find()
            .sort({ createdAt: -1 })
            .limit(5);
        
        res.status(200).json({
            success: true,
            data: feedbacks
        });
    } catch (error) {
        console.error('Error fetching feedback:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Submit new feedback
router.post('/', async (req, res) => {
    try {
        console.log('Received feedback data:', req.body);
        
        // Validate required fields
        if (!req.body.name || !req.body.email || !req.body.message || !req.body.rating) {
            console.error('Missing required fields:', req.body);
            return res.status(400).json({
                success: false,
                error: 'Missing required fields'
            });
        }

        // Validate rating
        const rating = parseInt(req.body.rating);
        if (isNaN(rating) || rating < 1 || rating > 5) {
            console.error('Invalid rating:', rating);
            return res.status(400).json({
                success: false,
                error: 'Rating must be between 1 and 5'
            });
        }

        const feedback = new Feedback({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message,
            rating: rating
        });

        console.log('Creating feedback:', feedback);
        await feedback.save();
        
        console.log('Feedback saved successfully');
        res.status(201).json({
            success: true,
            data: feedback
        });
    } catch (error) {
        console.error('Error saving feedback:', error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router; 