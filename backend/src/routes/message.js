const express = require('express');
const router = express.Router();
const message = require('../controllers/message.js');

const { cors, verifyToken } = require('./auth.js');

// Middleware Cross Origin Resource Sharing
router.use(cors);

// Middleware de vérification du token
router.use(verifyToken);



module.exports = router;