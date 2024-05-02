const userModel = require('../models/users.js');
const bcrypt = require('bcrypt');
// Ajouter ici les nouveaux require des nouveaux modèles
const groupModel = require('../models/groups.js');
const messageModel = require('../models/messages.js');
// eslint-disable-next-line no-unexpected-multiline
(async () => {
  
  // Regénère la base de données
  await require('../models/database.js').sync({ force: true });

  // Initialise la base avec quelques données
  let passhash = await bcrypt.hash('123456', 2);
  await userModel.create({
    name: 'Sebastien Viardot', email: 'Sebastien.Viardot@grenoble-inp.fr', passhash, isAdmin: true
  });

  // Ajouter ici le code permettant d'initialiser par défaut la base de donnée

  passhash = await bcrypt.hash('Azerty1234!', 2);
  await userModel.create({
    name: 'Hippolyte Bergeon', email: 'hippolyte.bergeon-jouvencon@grenoble-inp.org', passhash, isAdmin: false
  });

  passhash = await bcrypt.hash('Azerty1234!', 2);
  await userModel.create({
    name: 'Clement Correnoz', email: 'clement.correnoz@grenoble-inp.org', passhash, isAdmin: false
  });

  await groupModel.create({ 
    name: 'GroupeViardot', ownerId: 1
  });
  await groupModel.create({
    name: 'Ensiblagues', ownerId: 2
  });

  await messageModel.create({
    content: 'Bonjour', groupId: 1, userId: 1
  });

  await messageModel.create({
    content: 'Salut', groupId: 2, userId: 2
  });
})();
