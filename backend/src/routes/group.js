const express = require('express');
const router = express.Router();
const group = require('../controllers/group.js');

const { cors, verifyToken, verifyGroupOwner, verifyOwnershipOrMembership } = require('./auth.js');

// Middleware Cross Origin Resource Sharing
router.use(cors);

// Middleware de vérification du token
router.use(verifyToken);

// Routes nécessitant un token
router.get('/api/mygroups', group.listUserGroups);
router.post('/api/mygroups', group.createGroup);
router.get('/api/groupsmember', group.listMemberGroups);

// Pour le Middleware de vérification du propriétaire du groupe, on doit le définir à l'intérieur de la route
// car on a besoin de l'ID du groupe pour vérifier si l'utilisateur est bien le propriétaire du groupe

// Routes nécessitant la propriété du groupe
router.get('/api/mygroups/:gid', async (req, res, next) => {

  // Récupérer le paramètre
  const gid = req.params.gid;
  
  // Appeler le middleware en passant le paramètre
  await verifyGroupOwner(req, res, next, gid);
  
}, group.listGroupMembers);

router.put('/api/mygroups/:gid/:uid', verifyGroupOwner, async (req, res, next) => {
  const gid = req.params.gid;
  await verifyGroupOwner(req, res, next, gid);
},group.addUserToGroup);

router.delete('/api/mygroups/:gid', verifyGroupOwner, async (req, res, next) => {
  const gid = req.params.gid;
  await verifyGroupOwner(req, res, next, gid);
},group.deleteGroup);

router.delete('/api/mygroups/:gid/:uid', verifyOwnershipOrMembership, async (req, res, next) => {
  const gid = req.params.gid;
  await verifyOwnershipOrMembership(req, res, next, gid);
},group.removeUserFromGroup);



module.exports = router;