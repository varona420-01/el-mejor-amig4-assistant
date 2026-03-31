const express = require('express');
const router = express.Router();

let chatHistory = [];

// POST endpoint for sending messages
router.post('/send', (req, res) => {
    const message = req.body.message;
    if (!message) {
        return res.status(400).send('Message cannot be empty');
    }
    chatHistory.push({ message, timestamp: new Date() });
    res.status(201).send('Message sent');
});

// GET endpoint for retrieving chat history
router.get('/history', (req, res) => {
    res.status(200).json(chatHistory);
});

// DELETE endpoint for deleting messages
router.delete('/delete', (req, res) => {
    const { timestamp } = req.body;
    chatHistory = chatHistory.filter(msg => msg.timestamp !== timestamp);
    res.status(200).send('Message deleted');
});

module.exports = router;
