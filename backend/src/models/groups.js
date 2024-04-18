const Sequelize = require('sequelize');
const db = require('./database.js');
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

groups.belongsTo(userModel, {
  as: 'owner',
  foreignKey: {
    name: 'ownerId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  }
});

groups.belongsToMany(userModel, {
  through: 'User_Group',
  foreignKey: {
    name: 'groupId',
    onDelete: 'SET NULL' // au lieu de rien
  }  
});

userModel.belongsToMany(groups, {
  through: 'User_Group',
  foreignKey: 'member_id'
});

module.exports = groups;
