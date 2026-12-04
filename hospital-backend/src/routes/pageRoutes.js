const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Haripur Hospital',
        data: {
            title: 'Home',
            content: 'Your trusted partner in healthcare'
        }
    });
});

// About page
router.get('/about', (req, res) => {
    res.json({
        success: true,
        message: 'About Haripur Hospital',
        data: {
            title: 'About Us',
            content: 'Learn about our history and mission'
        }
    });
});

// Services page
router.get('/services', (req, res) => {
    res.json({
        success: true,
        message: 'Our Medical Services',
        data: {
            title: 'Services',
            content: 'Explore our comprehensive healthcare services'
        }
    });
});

// Doctors page
router.get('/doctors', (req, res) => {
    res.json({
        success: true,
        message: 'Our Medical Team',
        data: {
            title: 'Doctors',
            content: 'Meet our experienced medical professionals'
        }
    });
});

// Blog page
router.get('/blog', (req, res) => {
    res.json({
        success: true,
        message: 'Health Blog',
        data: {
            title: 'Blog',
            content: 'Latest healthcare insights and news'
        }
    });
});

// Appointment page
router.get('/appointment', (req, res) => {
    res.json({
        success: true,
        message: 'Book an Appointment',
        data: {
            title: 'Appointment',
            content: 'Schedule your visit with our doctors'
        }
    });
});

// Social Media page
router.get('/social', (req, res) => {
    res.json({
        success: true,
        message: 'Connect With Us',
        data: {
            title: 'Social Media',
            content: 'Stay updated with our latest news and updates'
        }
    });
});

// Emergency page
router.get('/emergency', (req, res) => {
    res.json({
        success: true,
        message: 'Emergency Services',
        data: {
            title: 'Emergency',
            content: '24/7 emergency medical services'
        }
    });
});

// Contact page
router.get('/contact', (req, res) => {
    res.json({
        success: true,
        message: 'Contact Us',
        data: {
            title: 'Contact',
            content: 'Get in touch with us'
        }
    });
});

module.exports = router; 