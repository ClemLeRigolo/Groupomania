<<<<<<< HEAD
const express = require('express')
const router = express.Router()
const user = require('../controllers/user.js')

const { verifyToken, verifyAdmin } = require('./auth');
=======
const express = require('express');
const router = express.Router();
const userModel = require('../models/users.js');
const user = require('../controllers/user.js');
const jws = require('jws');
require('mandatoryenv').load(['TOKENSECRET']);
const { TOKENSECRET, SECRET } = process.env;

// Middleware de vérification du token
function verifyToken(req, res, next) {
  const token = req.headers['x-access-token'];
  console.log(token);

  if (req.originalUrl === '/api/users' && req.method === 'POST') {
    console.log(`no token needed for ${req.method} ${req.originalUrl}`);
    return next();
  }

  if (!token) {
    return res.status(403).json({ message: 'Token non fourni' });
  }

  // Vérification de la validité du token
  if (!jws.verify(token, 'HS256', TOKENSECRET)) {
    return res.status(403).json({ message: 'Token invalide' });
  }

  // Vérification de l'existence de l'utilisateur dans la base de données
  const userEmail = jws.decode(token).payload;
  userExistsInDatabase(userEmail).then((exists) => {
    if (!exists) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }
    // Si toutes les vérifications sont réussies, passez au prochain middleware
    next();
  });


}

//Middleware de vérification du rôle admin
function verifyAdmin(req, res, next) {
  const token = req.headers['x-access-token'];
  const userEmail = jws.decode(token).payload;
  userModel.findOne({ where: { email: userEmail } }).then((user) => {
    if (user.isAdmin) {
      next();
    } else {
      return res.status(403).json({ message: 'Accès refusé' });
    }
  });
}
  
// Fonction pour vérifier l'existence de l'utilisateur dans la base de données
async function userExistsInDatabase(userEmail) {
// Code pour vérifier l'existence de l'utilisateur dans la base de données
// Retourne true si l'utilisateur avec userEmail existe, sinon false
  try {
    const user = await userModel.findOne({ where: { email: userEmail } });
    if (user) {
      console.log('Utilisateur trouvé dans la base de données:', user);
      return true; // L'utilisateur existe
    } else {
      console.log('Utilisateur non trouvé dans la base de données');
      return false; // L'utilisateur n'existe pas
    }
  } catch (error) {
    console.error('Erreur lors de la recherche de l\'utilisateur dans la base de données :', error);
    return false; // Gestion de l'erreur, l'utilisateur est considéré comme inexistant
  }
}
>>>>>>> 448a7ce746ec3dcc50996f6bba53976ab4070ff3
  
// Routes avec vérification du token & admin

router.put('/api/users/:id', verifyToken, verifyAdmin, user.updateUser);
router.delete('/api/users/:id', verifyToken, verifyAdmin, user.deleteUser);
router.put('/api/users/:id/isadmin', verifyToken, verifyAdmin, user.updateIsAdmin);

// Routes avec vérification du token

router.get('/api/users', verifyToken, user.getUsers);
router.put('/api/password', verifyToken, user.updatePassword);

// Routes sans vérification du token

router.post('/login', user.login); 
router.post('/api/users', user.newUser);


module.exports = router;
