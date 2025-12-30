const express = require('express');
const router = express.Router();
const { sendMovieRecommendations } = require('../controllers/suggestionController');

router.post('/send-recommendations', sendMovieRecommendations);

module.exports = router;
