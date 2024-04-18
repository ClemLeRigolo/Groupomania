const jws = require('jws');
require('mandatoryenv').load(['TOKENSECRET']);
const { TOKENSECRET, SECRET } = process.env;
const userModel = require('../models/users.js');
const groupModel = require('../models/groups.js');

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

// Middleware CORS
function cors(req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,PATCH,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization,Content-Length,X-Requested-With');

  next();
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
async function verifyGroupOwner(req, res, next, gid) {
  const token = req.headers['x-access-token'];
  const userEmail = jws.decode(token).payload;
  console.log('gid!!!!', gid);
  try {
    const user = await userModel.findOne({ where: { email: userEmail } });
    
    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }
    
    const group = await groupModel.findOne({ where: { id: gid } });
    
    if (!group) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    
    if (group.ownerId !== user.id && !user.isAdmin) {
      return res.status(403).json({ message: 'Accès refusé. Vous n\'êtes pas le propriétaire du groupe ni administrateur' });
    }
    
    next();
  } catch (error) {
    console.error('Erreur lors de la vérification du propriétaire du groupe :', error);
    return res.status(500).json({ message: 'Une erreur s\'est produite lors de la vérification du propriétaire du groupe' });
  }
}

//Middleware de vérification de l'appartenance à un groupe
async function verifyGroupMembership(req, res, next, gid) {
  const token = req.headers['x-access-token'];
  const userEmail = jws.decode(token).payload;
  console.log('gid!!!!', gid);
  try {
    const user = await userModel.findOne({ where: { email: userEmail } });
    
    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }
    
    const group = await groupModel.findOne({ where: { id: gid } });
    
    if (!group) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    
    const isMember = group.members.some((member) => member.id === user.id);
    
    if (!isMember) {
      return res.status(403).json({ message: 'Accès refusé. Vous n\'êtes pas membre de ce groupe' });
    }
    
    next();
  } catch (error) {
    console.error('Erreur lors de la vérification de l\'appartenance au groupe :', error);
    return res.status(500).json({ message: 'Une erreur s\'est produite lors de la vérification de l\'appartenance au groupe' });
  }
}

async function verifyOwnershipOrMembership(req, res, next, gid) {
  //use verifyGroupOwner and verifyGroupMembership
  const token = req.headers['x-access-token'];
  const userEmail = jws.decode(token).payload;
  console.log('gid!!!!', gid);
  try {
    const user = await userModel.findOne({ where: { email: userEmail } });
    
    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }
    
    const group = await groupModel.findOne({ where: { id: gid } });
    
    if (!group) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    
    if (group.ownerId !== user.id && !user.isAdmin && !group.members.some((member) => member.id === user.id)) {
      return res.status(403).json({ message: 'Accès refusé. Vous n\'êtes pas le propriétaire du groupe, ni administrateur, ni membre du groupe' });
    }
    
    next();
  } catch (error) {
    console.error('Erreur lors de la vérification du propriétaire du groupe :', error);
    return res.status(500).json({ message: 'Une erreur s\'est produite lors de la vérification du propriétaire du groupe' });
  }
}

module.exports = {
  cors,
  verifyToken,
  verifyAdmin,
  verifyGroupOwner,
  verifyOwnershipOrMembership
};