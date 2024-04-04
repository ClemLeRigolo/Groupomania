const Sequelize = require('sequelize');
const db = require('./database.js');
<<<<<<< HEAD

const users = db.define(
  'users',
  {
    id: {
      primaryKey: true,
      type: Sequelize.INTEGER,
      autoIncrement: true,
    },
    name: {
      type: Sequelize.STRING(128),
      validate: {
        is: /^[a-z\-'\s]{1,128}$/i,
      },
    },
    email: {
      type: Sequelize.STRING(128),
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    passhash: {
      type: Sequelize.STRING(60),
      validate: {
        is: /^[0-9a-z\\/$.]{60}$/i,
      },
    },
    isAdmin: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
    },
  },
  { timestamps: false }
);

module.exports = users;
=======
const users = db.define('users', {
  id: {
    primaryKey: true,
    type: Sequelize.INTEGER,
    autoIncrement: true
  },
  name: {
    type: Sequelize.STRING(128),
    validate: {
      is: /^[a-z\-'\s]{1,128}$/i
    }
  },
  email: {
    type: Sequelize.STRING(128),
    unique: true,
    validate: {
      isEmail: true
    }
  },
  passhash: {
    type: Sequelize.STRING(60),
    validate: {
      is: /^[0-9a-z\\/$.]{60}$/i
    }
  },
  isAdmin: {
    type: Sequelize.BOOLEAN,
    defaultValue: false // Default value for isAdmin is set to false
  }
}, { timestamps: false });
module.exports = users;
>>>>>>> 448a7ce746ec3dcc50996f6bba53976ab4070ff3
