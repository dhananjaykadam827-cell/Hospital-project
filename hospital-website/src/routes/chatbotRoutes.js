const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');

// Route for handling chatbot messages
router.post('/message', chatbotController.handleMessage);

module.exports = router;