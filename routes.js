const express = require('express');
const router = express.Router();
const ChatbotController = require('./controllers/chatbot.controller');

router.post('/ask-ai', ChatbotController.askAI);
router.post('/save', ChatbotController.saveChat);
router.get('/history', ChatbotController.getHistory);

module.exports = router;
