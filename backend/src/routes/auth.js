const jws = require('jws');
require('mandatoryenv').load(['TOKENSECRET']);
const { TOKENSECRET, SECRET } = process.env;
const userModel = require('../models/users.js');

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

//Middleware de vérification de la propriété d'un groupe
async function verifyGroupOwner(req, res, next) {
  const token = req.headers['x-access-token'];
  const userEmail = jws.decode(token).payload;
  const user = await userModel.findOne({ where: { email: userEmail } });
  const groupId = req.params.id;
  if (user.groupId === groupId) {
    next();
  } else {
    return res.status(403).json({ message: 'Accès refusé' });
  }
}

//Middleware de vérification de l'appartenance à un groupe
async function verifyGroup(req, res, next) {
  const token = req.headers['x-access-token'];
  const userEmail = jws.decode(token).payload;
  const user = await userModel.findOne({ where: { email: userEmail } });
  const groupId = req.params.id;
  if (user.groupId === groupId) {
    next();
  } else {
    return res.status(403).json({ message: 'Accès refusé' });
  }
}

module.exports = {
  verifyToken,
  verifyAdmin
};