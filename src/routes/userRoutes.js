const express = require('express');
const rateLimit = require('express-rate-limit');
const gig = require('../controllers/gigController');

const router = express.Router();

// slows down password guessing on the two open routes
const authLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false });

router.post('/signup', authLimiter, gig.signup);
router.post('/login', authLimiter, gig.login);

module.exports = router;
