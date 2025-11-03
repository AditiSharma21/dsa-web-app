const express = require('express');
const router = express.Router();
const { createOrder, verifyWebhook } = require('../controllers/paymentController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/create', authMiddleware.requireAuth, createOrder);
router.post('/webhook', verifyWebhook);

module.exports = router;
