const jws = require('jws');
const userModel = require('../models/users.js');


async function getConnectedUserId(req, res) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Get the id of the connected user'
  const token = req.headers['x-access-token'];
  const { payload } = jws.decode(token);
  const user = await userModel.findOne({ where: { email: payload } });
  //res.json({ status: true, message: 'Returning user id', data: user.id })
  return user.id;
}

async function checkIfUserInGroup(userId, groupId) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Check if user is in group'
  const user = await userModel.findByPk(userId);
  const groups = await user.getGroups();
  for (const group of groups) {
    if (group.id == groupId) {
      return true;
    }
  }
  return false;
}

module.exports = { getConnectedUserId, checkIfUserInGroup };