const express = require('express');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// For now, cart is managed on frontend
// Later you can add cart management endpoints

router.post('/', authMiddleware, (req, res) => {
  res.json({ message: 'Cart endpoint' });
});

module.exports = router;