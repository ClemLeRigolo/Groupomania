const userModel = require('../models/users.js');
const bcrypt = require('bcrypt');
// Ajouter ici les nouveaux require des nouveaux modèles
const groupModel = require('../models/groups.js');
// eslint-disable-next-line no-unexpected-multiline
(async () => {
  // Regénère la base de données
  await require('../models/database.js').sync({ force: true });
  console.log('Base de données créée.');
  // Initialise la base avec quelques données
<<<<<<< HEAD
  let passhash = await bcrypt.hash('123456', 2)
  console.log(passhash)
  await userModel.create({
    name: 'Sebastien Viardot', email: 'Sebastien.Viardot@grenoble-inp.fr', passhash, isAdmin: true
  })

  passhash = await bcrypt.hash('Azerty1234!', 2)
  console.log(passhash)
  await userModel.create({
    name: 'Hippolyte Bergeon', email: 'hippolyte.bergeon-jouvencon@grenoble-inp.org', passhash, isAdmin: true
  })

  // Ajouter ici le code permettant d'initialiser par défaut la base de donnée
  await groupModel.create({ name: 'Groupe'})
  await groupModel.create({ name: 'Group'})

  console.log('Base de données initialisée.')
})()
=======
  const passhash = await bcrypt.hash('123456', 2);
  console.log(passhash);
  await userModel.create({
    name: 'Sebastien Viardot', email: 'Sebastien.Viardot@grenoble-inp.fr', passhash, isAdmin: true
  });
  // Ajouter ici le code permettant d'initialiser par défaut la base de donnée
})();
>>>>>>> 448a7ce746ec3dcc50996f6bba53976ab4070ff3
