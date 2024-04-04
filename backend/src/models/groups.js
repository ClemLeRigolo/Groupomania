const Sequelize = require('sequelize');
const db = require('./database.js');
<<<<<<< HEAD
const userModel = require('./users.js');

const groups = db.define(
  'groups',
  {
    id: {
      primaryKey: true,
      type: Sequelize.INTEGER,
      autoIncrement: true,
    },
    name: {
      type: Sequelize.STRING(128),
      unique: true,
    },
    ownerId: {
      type: Sequelize.INTEGER,
      references: {
        model: userModel,
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
  },
  { timestamps: false }
);

groups.belongsTo(userModel, { as: 'owner', foreignKey: 'ownerId' });
groups.belongsToMany(userModel, { through: 'User_Group', foreignKey: 'groupId' });
userModel.belongsToMany(groups, { through: 'User_Group', foreignKey: 'member_id' });

module.exports = groups;
=======
const groups = db.define('groups', {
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
  }
}, { timestamps: false });
>>>>>>> 448a7ce746ec3dcc50996f6bba53976ab4070ff3
