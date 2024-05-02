const express = require('express');
const router = express.Router();
const user = require('../controllers/user.js');

const { verifyAdmin } = require('./auth');

// Routes avec vérification du token & admin

router.put('/api/users/:id', verifyAdmin, user.updateUser);
router.delete('/api/users/:id', verifyAdmin, user.deleteUser);
router.put('/api/users/:id/isadmin', verifyAdmin, user.updateIsAdmin);

// Routes avec vérification du token

router.get('/api/users', user.getUsers);
router.put('/api/password', user.updatePassword);

// Routes sans vérification du token

router.post('/login', user.login); 
router.post('/register', user.register);


module.exports = router;
