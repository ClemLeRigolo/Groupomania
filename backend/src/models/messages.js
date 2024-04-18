const Sequelize = require('sequelize');
const db = require('./database');
const users = require('./users');
const groups = require('./groups');

const messages = db.define(
  'messages',
  {
    id: {
      primaryKey: true,
      type: Sequelize.INTEGER,
      autoIncrement: true
    },
    content: {
      type: Sequelize.STRING(128)
    },
    createdAt: {
      type: Sequelize.DATE,
      notNull: true
    },
    userId: {
      type: Sequelize.INTEGER,
      references: {
        model: users,
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },
    groupId: {
      type: Sequelize.INTEGER,
      references: {
        model: groups,
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    }
  },
  {
    timestamps: false
  }
);

messages.belongsTo(users, {
  foreignKey: 'userId'
});

messages.belongsTo(groups, {
  foreignKey: 'groupId'
});

module.exports = messages;