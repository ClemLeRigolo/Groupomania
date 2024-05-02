const express = require('express');
const router = express.Router();
const message = require('../controllers/message.js');

const { verifyToken, verifyOwnershipOrMembership } = require('./auth.js');

// Middleware de vérification du token + vérification de l'appartenance ou de la propriété au groupe
router.use(verifyToken);
router.use(verifyOwnershipOrMembership);

router.get('/api/messages/:gid', message.listGroupMessages);

router.post('/api/messages/:gid', message.createMessage);

module.exports = router;