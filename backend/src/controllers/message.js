const status = require('http-status');
const groupModel = require('../models/groups.js');
const userModel = require('../models/users.js');
const messageModel = require('../models/messages.js');
const has = require('has-keys');
const CodeError = require('../util/CodeError.js');
const jws = require('jws');
const {getConnectedUserId, checkIfUserInGroup} = require('./helpers.js');

module.exports = {
    async listGroupMessages(req, res) {
        // #swagger.tags = ['Messages']
        // #swagger.summary = 'List group messages'
        // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }
    
        const { gid } = req.params;
        const group = await groupModel.findByPk(gid);
    
        if (!group) {
            throw new CodeError('Group not found', status.NOT_FOUND);
        }
    
        const messages = await messageModel.findAll({
            where: { groupId: gid },
            attributes: ['id', 'content', 'createdAt'],
            include: { model: userModel, attributes: ['id', 'name', 'email'] },
        });
        res.json({ status: true, message: 'Returning group messages', data: messages });
    },
    
    async createMessage(req, res) {
        // #swagger.tags = ['Messages']
        // #swagger.summary = 'Create a new message'
        // #swagger.parameters['gid'] = { in: 'path', description: "Group ID", required: true }
        // #swagger.parameters['obj'] = { in: 'body', schema: { $content: 'Message content' }}
    
        if (!has(req.body, 'content')) {
            throw new CodeError('You must specify the content', status.BAD_REQUEST);
        }
    
        const { content } = req.body;
        const { gid } = req.params;

        const createdAt = new Date();
    
        const userId = await getConnectedUserId(req, res);
    
        // if (!await checkIfUserInGroup(userId, gid)) {
        //     throw new CodeError('User not in group', status.FORBIDDEN);
        // }
    
        await messageModel.create({ content, createdAt, groupId: gid, userId });
        res.json({ status: true, message: 'Message Created' });
    },
    };
