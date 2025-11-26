const express = require('express');
const router = express.Router();
const urlController = require('../controllers/urlController');

// Rotas e controladores
router.post('/api/shorten', urlController.shortenUrl);
router.get('/api/stats/:id', urlController.getStats);
router.get('/:id', urlController.redirectUrl);

module.exports = router;