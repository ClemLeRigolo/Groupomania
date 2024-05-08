const userModel = require('../models/users.js');
const bcrypt = require('bcrypt');
const groupModel = require('../models/groups.js');
const messageModel = require('../models/messages.js');
// eslint-disable-next-line no-unexpected-multiline
(async () => {
  
  // Regénère la base de données
  await require('../models/database.js').sync({ force: true });

  // Initialise la base avec quelques données
  let passhash = await bcrypt.hash('123456', 2);
  const user1 = await userModel.create({
    name: 'Sebastien Viardot', email: 'Sebastien.Viardot@grenoble-inp.fr', passhash, isAdmin: true
  });

  // Ajouter ici le code permettant d'initialiser par défaut la base de donnée

  passhash = await bcrypt.hash('Azerty1234!',2);
  const user2 = await userModel.create({
    name: 'Hippolyte Bergeon', email: 'hippolyte.bergeon-jouvencon@grenoble-inp.org', passhash, isAdmin: true
  });

  const user3 = await userModel.create({
    name: 'Clement Correnoz', email: 'clement.correnoz@grenoble-inp.org', passhash, isAdmin: true
  });

  const user4 = await userModel.create({
    name: 'Gavril Loyer', email: 'gavril.loyer@grenoble-inp.org', passhash, isAdmin: false
  });

  const user5 = await userModel.create({
    name: 'Alexis Sanson', email: 'alexis.sanson@grenoble-inp.org', passhash, isAdmin: false
  });

  const user6 = await userModel.create({
    name: 'Manuel Selva', email: 'manuel.selva@grenoble-inp.fr', passhash, isAdmin: false
  });

  const user7 = await userModel.create({
    name: 'Jean Valjean', email: 'jean.valjean@grenoble-inp.org', passhash, isAdmin: false
  });

  const GroupeViardot = await groupModel.create({ 
    name: 'GroupeViardot', ownerId: 1
  });
  GroupeViardot.addUser(user1);
  GroupeViardot.addUser(user2);
  GroupeViardot.addUser(user3);
  const Ensiblagues = await groupModel.create({
    name: 'Ensiblagues', ownerId: 2
  });
  Ensiblagues.addUser(user2);
  Ensiblagues.addUser(user3);
  const Gamimag = await groupModel.create({
    name: 'Gamimag', ownerId: 4
  });
  Gamimag.addUser(user2);
  Gamimag.addUser(user3);
  Gamimag.addUser(user5);
  Gamimag.addUser(user4);
  const BPI = await groupModel.create({
    name: 'BPI', ownerId: 6
  });
  BPI.addUser(user6);
  BPI.addUser(user7);
  const Ensimag = await groupModel.create({
    name: 'Groupe de l\'Ensimag', ownerId: 3
  });
  Ensimag.addUser(user3);
  Ensimag.addUser(user2);
  Ensimag.addUser(user5);
  Ensimag.addUser(user4);

  await messageModel.create({
    content: 'Bonjour', groupId: 1, userId: 1
  });
  await messageModel.create({
    content: 'Bonjour monsieur !', groupId: 1, userId: 2
  });
  await messageModel.create({
    content: 'Bonjour monsieur !', groupId: 1, userId: 3
  });

  await messageModel.create({
    content: 'Salut', groupId: 2, userId: 2
  });
  await messageModel.create({
    content: 'Savez-vous qui est Bob Marlex ?', groupId: 2, userId: 3
  });
  await messageModel.create({
    content: 'Euh…', groupId: 2, userId: 2
  });
  await messageModel.create({
    content: 'Bah, c\'est un chanteur de regex', groupId: 2, userId: 3
  });

  await messageModel.create({
    content: 'Salut à tous, j\'organise une lan prochainement n\'hésitez pas à vous inscrire', groupId: 3, userId: 4
  });
  await messageModel.create({
    content: 'Je suis partant', groupId: 3, userId: 5
  });
  await messageModel.create({
    content: 'Moi aussi', groupId: 3, userId: 2
  });
  await messageModel.create({
    content: 'Il y aura quels jeux ?', groupId: 3, userId: 3
  });

  await messageModel.create({
    content: 'Bonjour et bienvenue dans le cours de BPI', groupId: 4, userId: 6
  });
  await messageModel.create({
    content: 'Bonjour', groupId: 4, userId: 7
  });

  await messageModel.create({
    content: 'La machine à café ne marche plus ?', groupId: 5, userId: 2
  });
  await messageModel.create({
    content: 'Non, elle est en panne', groupId: 5, userId: 4
  });
  await messageModel.create({
    content: 'Dommage', groupId: 5, userId: 2
  });
  await messageModel.create({
    content: 'Oui, c\'est embêtant', groupId: 5, userId: 4
  });
  await messageModel.create({
    content: 'Sinon allez au distributeur il y a des boissons', groupId: 5, userId: 3
  });

})();
