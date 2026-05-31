const express = require('express');
const router = express.Router();
const { generateAIAnswer } = require('../services/gemini');
const { searchWebsites } = require('../services/search');

router.post('/', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const [aiAnswer, results] = await Promise.all([
      generateAIAnswer(query),
      searchWebsites(query),
    ]);

    res.json({
      ai: aiAnswer,
      results: results,
    });
  } catch (error) {
    console.error('Search route error:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;