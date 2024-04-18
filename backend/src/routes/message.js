const express = require('express');
const router = express.Router();
const message = require('../controllers/message.js');

const { verifyToken } = require('./auth.js');

// Middleware de vérification du token
router.use(verifyToken);



module.exports = router;