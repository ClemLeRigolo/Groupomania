const express = require('express');
const router = express.Router();
const group = require('../controllers/group.js');

const { verifyToken } = require('./auth.js');

// Middleware de vérification du token
router.use(verifyToken);

// Routes nécessitant un token
router.get('/api/mygroups', group.listUserGroups);
router.post('/api/mygroups', group.createGroup);
router.get('/api/mygroups/:gid', group.listGroupMembers);
router.put('/api/mygroups/:gid/:uid', group.addUserToGroup);
router.delete('/api/mygroups/:gid/:uid', group.removeUserFromGroup);
router.get('/api/groupsmember', group.listMemberGroups);

module.exports = router;