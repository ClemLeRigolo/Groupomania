const status = require('http-status');
const groupModel = require('../models/groups.js');
const userModel = require('../models/users.js');
const has = require('has-keys');
const CodeError = require('../util/CodeError.js');
const jws = require('jws');
const {getConnectedUserId, checkIfUserInGroup} = require('./helpers.js');

module.exports = {
  async listUserGroups(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'List user groups'
    const userId = await getConnectedUserId(req, res);
    const user = await userModel.findByPk(userId);
  
    let whereClause = { ownerId: userId };
    console.log('UTILISATEUR:',user);
    if (user.isAdmin) {
      whereClause = {};
    }
  
    const groups = await groupModel.findAll({
      where: whereClause,
      attributes: ['id', 'name'],
    });
    const message = user.isAdmin ? 'Returning all groups' : 'Returning user groups';
    res.json({ status: true, message: message, data: groups });
  },

  async createGroup(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'Create a new group'
    // #swagger.parameters['obj'] = { in: 'body', schema: { $name: 'Group Name' }}

    if (!has(req.body, 'name') || !req.body.name) {
      throw new CodeError('You must specify the name', status.BAD_REQUEST);
    }

    const userId = await getConnectedUserId(req, res);

    // Création du groupe
    let group = await groupModel.create({
      name: req.body.name,
      ownerId: userId
    });
  
    // On récupère directement l'objet créé
    // Plutôt que de faire find par son id / nom
    group = group.toJSON(); 
  
    res.json({
      status: true, 
      message: 'Group Created',
      data: group
    });
  },

  async listGroupMembers(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'List group members'
    // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }

    const { gid } = req.params;
    const group = await groupModel.findByPk(gid);

    if (!group) {
      throw new CodeError('Group not found', status.NOT_FOUND);
    }

    const members = await group.getUsers({ attributes: ['id', 'name', 'email'] });
    res.json({ status: true, message: 'Returning group members', data: members });
  },

  async addUserToGroup(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'Add user to group'
    // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }
    // #swagger.parameters['uid'] = { in: 'path', description: "User ID", required: true }

    const { gid, uid } = req.params;
    const group = await groupModel.findByPk(gid);

    if (!group) {
      throw new CodeError('Group not found', status.NOT_FOUND);
    }

    const user = await userModel.findByPk(uid);

    if (!user) {
      throw new CodeError('User not found', status.NOT_FOUND);
    }

    if (await checkIfUserInGroup(uid, gid)) {
      throw new CodeError('User already in group', status.BAD_REQUEST);
    }

    await group.addUser(user);
    res.json({ status: true, message: 'User added to group' });
  },

  async deleteGroup(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'Delete group'
    // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }

    const { gid } = req.params;
    const group = await groupModel.findByPk(gid);

    if (!group) {
      throw new CodeError('Group not found', status.NOT_FOUND);
    }

    // Remove all users from group
    await group.setUsers([]);
    
    await group.destroy();
    res.json({ status: true, message: 'Group deleted' });
  },

  async removeUserFromGroup(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'Remove user from group'
    // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }
    // #swagger.parameters['uid'] = { in: 'path', description: "User ID", required: true }

    const { gid, uid } = req.params;
    const group = await groupModel.findByPk(gid);

    if (!group) {
      throw new CodeError('Group not found', status.NOT_FOUND);
    }

    const user = await userModel.findByPk(uid);

    if (!user) {
      throw new CodeError('User not found', status.NOT_FOUND);
    }

    if (!await checkIfUserInGroup(uid, gid)) {
      throw new CodeError('User not in group', status.BAD_REQUEST);
    }

    await group.removeUser(user);
    res.json({ status: true, message: 'User '+ uid +' removed from group '+ gid});
  },

  async listMemberGroups(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'List member groups'
    const userId = await getConnectedUserId(req, res);
    const groups = await groupModel.findAll({
      include: [
        {
          model: userModel,
          where: { id: userId },
          attributes: [] // Do not return user attributes
        },
      ],
      attributes: ['id', 'name'],
    });
    res.json({ status: true, message: 'Returning groups current user is in', data: groups });
    
  },
  async leaveGroup(req, res) {
    // #swagger.tags = ['Groups']
    // #swagger.summary = 'Leave group'
    // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }

    const { gid } = req.params;
    const userId = await getConnectedUserId(req, res);
    const group = await groupModel.findByPk(gid);

    if (!group) {
      throw new CodeError('Group not found', status.NOT_FOUND);
    }

    if (!await checkIfUserInGroup(userId, gid)) {
      throw new CodeError('User not in group', status.BAD_REQUEST);
    }

    const user = await userModel.findByPk(userId);
    await group.removeUser(user);
    res.json({ status: true, message: 'User left the group' });
  }
};