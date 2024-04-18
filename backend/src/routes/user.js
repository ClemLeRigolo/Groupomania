const express = require('express');
const router = express.Router();
const user = require('../controllers/user.js');

const { cors, verifyToken, verifyAdmin } = require('./auth');
  
// Middleware Cross Origin Resource Sharing
router.use(cors);

// Routes avec vérification du token & admin

router.put('/api/users/:id', verifyToken, verifyAdmin, user.updateUser);
router.delete('/api/users/:id', verifyToken, verifyAdmin, user.deleteUser);
router.put('/api/users/:id/isadmin', verifyToken, verifyAdmin, user.updateIsAdmin);

// Routes avec vérification du token

router.get('/api/users', verifyToken, user.getUsers);
router.put('/api/password', verifyToken, user.updatePassword);

// Routes sans vérification du token

router.post('/login', user.login); 
router.post('/api/users', user.register);


module.exports = router;
