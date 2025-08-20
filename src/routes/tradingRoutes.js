const express = require('express');
const router = express.Router();
const tradingController = require('../controllers/tradingController');

router.post('/buy', tradingController.buy);
router.post('/sell', tradingController.sell);

module.exports = router;