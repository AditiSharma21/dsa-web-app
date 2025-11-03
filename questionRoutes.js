const express = require('express');
const router = express.Router();
const { getQuestions, seedQuestions, updateProgress } = require('../controllers/questionController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware.optionalAuth, getQuestions);
router.post('/progress', authMiddleware.requireAuth, updateProgress);
router.post('/seed', seedQuestions); // protect in prod

module.exports = router;
