const express = require('express');
const router = express.Router();

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

// The key stays on the server, so visitors never receive it.
router.post('/', async (req, res) => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return res.status(503).json({ error: 'The chatbot is not set up' });
    if (!Array.isArray(req.body.contents)) return res.status(400).json({ error: 'Missing messages' });

    try {
        const response = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            body: JSON.stringify({ contents: req.body.contents })
        });
        if (!response.ok) return res.status(502).json({ error: 'The chatbot could not reply' });
        res.json(await response.json());
    } catch (error) {
        console.error('Chatbot error:', error.message);
        res.status(502).json({ error: 'The chatbot could not reply' });
    }
});

module.exports = router;
