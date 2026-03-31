const express = require('express');
const router = express.Router();

// POST endpoint for translation
router.post('/translate', (req, res) => {
    const { text, targetLanguage, sourceLanguage } = req.body;
    
    // Validation
    if (!text || !targetLanguage) {
        return res.status(400).json({ error: 'Missing required fields: text, targetLanguage' });
    }

    // TODO: Integrate with Google Translate API or DeepL
    // For now, return a mock response
    const translatedText = `[Translated from ${sourceLanguage || 'auto'} to ${targetLanguage}]: ${text}`;
    
    res.json({ 
        success: true,
        originalText: text,
        translatedText: translatedText,
        sourceLanguage: sourceLanguage || 'auto',
        targetLanguage: targetLanguage
    });
});

// GET endpoint for supported languages
router.get('/languages', (req, res) => {
    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Spanish' },
        { code: 'fr', name: 'French' },
        { code: 'de', name: 'German' },
        { code: 'it', name: 'Italian' },
        { code: 'pt', name: 'Portuguese' },
        { code: 'ru', name: 'Russian' },
        { code: 'ja', name: 'Japanese' },
        { code: 'zh', name: 'Chinese' },
        { code: 'ar', name: 'Arabic' }
    ];
    res.json({ supportedLanguages: languages });
});

module.exports = router;