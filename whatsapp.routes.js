const express = require('express');
const router = express.Router();
const whatsappController = require('../controllers/whatsapp.controller');

// Webhook verification (GET)
router.get('/', whatsappController.verifyWebhook);

// Handling incoming messages (POST)
router.post('/', whatsappController.handleWebhook);

module.exports = router;
