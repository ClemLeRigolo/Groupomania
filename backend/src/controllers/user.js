<<<<<<< HEAD
const status = require('http-status')
const userModel = require('../models/users.js')
const has = require('has-keys')
const CodeError = require('../util/CodeError.js')
const bcrypt = require('bcrypt')
const jws = require('jws')
require('mandatoryenv').load(['TOKENSECRET'])
const { TOKENSECRET } = process.env
const {getConnectedUserId} = require('./helpers.js')

=======
const status = require('http-status');
const userModel = require('../models/users.js');
const has = require('has-keys');
const CodeError = require('../util/CodeError.js');
const bcrypt = require('bcrypt');
const jws = require('jws');
require('mandatoryenv').load(['TOKENSECRET']);
const { TOKENSECRET } = process.env;
>>>>>>> 448a7ce746ec3dcc50996f6bba53976ab4070ff3

function validPassword (password) {
  return /^(?=.*[\d])(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*])[\w!@#$%^&*]{8,}$/.test(password);
}

<<<<<<< HEAD
=======
async function getConnectedUserId(req, res) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Get the id of the connected user'
  const token = req.headers['x-access-token'];
  const { payload } = jws.decode(token);
  const user = await userModel.findOne({ where: { email: payload } });
  //res.json({ status: true, message: 'Returning user id', data: user.id })
  return user.id;
}

>>>>>>> 448a7ce746ec3dcc50996f6bba53976ab4070ff3
module.exports = {
  async login (req, res) {
    // #swagger.tags = ['Users']
    // #swagger.summary = 'Verify credentials of user using email and password and return token'
    // #swagger.parameters['obj'] = { in: 'body', schema: { $email: 'John.Doe@acme.com', $password: '12345'}}
    if (!has(req.body, ['email', 'password'])) throw new CodeError('You must specify the email and password', status.BAD_REQUEST);
    const { email, password } = req.body;
    const user = await userModel.findOne({ where: { email } });
    if (user) {
      if (await bcrypt.compare(password, user.passhash)) {
        const token = jws.sign({ header: { alg: 'HS256' }, payload: email, secret: TOKENSECRET });
        res.json({ status: true, message: 'Login/Password ok', token });
        return;
      }
    }
    res.status(status.FORBIDDEN).json({ status: false, message: 'Wrong email/password' });
  },
  async newUser(req, res) {
    // #swagger.tags = ['Users']
    // #swagger.summary = 'New User'
    // #swagger.parameters['obj'] = { in: 'body', description:'Name and email', schema: { $name: 'John Doe', $email: 'John.Doe@acme.com', $password: '1m02P@SsF0rt!'}}
    console.log(req.body);
    if (!has(req.body, ['name', 'email', 'password'])) throw new CodeError('You must specify the name and email', status.BAD_REQUEST);
    const { name, email, password } = req.body;
    console.log(req.body);
    if (!validPassword(password)) throw new CodeError('Weak password!', status.BAD_REQUEST);
    await userModel.create({ name, email, passhash: await bcrypt.hash(password, 2), isAdmin: false }); // Set isAdmin to false when creating a new user
    res.json({ status: true, message: 'User Added' });
  },
  async getUsers (req, res) {
    // #swagger.tags = ['Users']
    // #swagger.summary = 'Get All users'
    const data = await userModel.findAll({ attributes: ['id', 'name', 'email', 'isAdmin'] });
    res.json({ status: true, message: 'Returning users', data });
  },
  async updateUser (req, res) {
    // #swagger.tags = ['Users']
    // #swagger.summary = 'Mettre à jour les informations de l utilisateur (réservé à un utilisateur administrateur)'
    // #swagger.parameters['obj'] = { in: 'body', schema: { $name: 'John Doe', $email: 'John.Doe@acme.com', $password: '1m02P@SsF0rt!' }}
    const userModified = {};
    for (const field of ['name', 'email', 'password']) {
      if (has(req.body, field)) {
        if (field === 'password') {
          userModified.passhash = await bcrypt.hash(req.body.password, 2);
        } else {
          userModified[field] = req.body[field];
        }
      }
    }
    if (Object.keys(userModified).length === 0) throw new CodeError('You must specify the name, email or password', status.BAD_REQUEST);
    await userModel.update(userModified, { where: { id: req.params.id } });
    res.json({ status: true, message: 'User updated' });
  },
  async deleteUser (req, res) {
    // #swagger.tags = ['Users']
    // #swagger.summary = 'Delete User'
    if (!has(req.params, 'id')) throw new CodeError('You must specify the id', status.BAD_REQUEST);
    const { id } = req.params;
    await userModel.destroy({ where: { id } });
    res.json({ status: true, message: 'User deleted' });
  },
  async updateIsAdmin(req, res) {  
    // #swagger.tags = ['Users']
    // #swagger.summary = "Mettre à jour la propriété isAdmin d'un utilisateur"
    // #swagger.parameters['id'] = { in: 'path', description: "ID de l'utilisateur", required: true }
    // #swagger.parameters['obj'] = { in: 'body', schema: { $isAdmin: true } }
  
    const { id } = req.params;
    const { isAdmin } = req.body;
    console.log(isAdmin);
    if (typeof isAdmin !== 'boolean') {
      throw new CodeError('La propriété isAdmin doit être un booléen', status.BAD_REQUEST);
    }
  
    await userModel.update({ isAdmin }, { where: { id } });
    res.json({ status: true, message: 'Propriété isAdmin mise à jour avec succès' });
  },
  async updatePassword(req, res) {
    // #swagger.tags = ['Users']
    // #swagger.summary = 'Mettre à jour le mot de passe de l utilisateur'
    // #swagger.parameters['obj'] = { in: 'body', schema: { $password: '1m02P@SsF0rt!' }}
  
    try {
      const { password } = req.body;
  
      // Obtenir l'ID de l'utilisateur connecté
      const connectedUserId = await getConnectedUserId(req, res);
  
      // Mettre à jour le mot de passe de l'utilisateur avec l'ID correspondant
      const user = await userModel.findByPk(connectedUserId);
      if (!user) {
        return res.status(404).json({ status: false, message: 'Utilisateur non trouvé' });
      }
  
      // Mettre à jour le mot de passe de l'utilisateur
      user.passhash = await bcrypt.hash(password, 2);
      await user.save();
  
      res.json({ status: true, message: 'Mot de passe mis à jour avec succès' });
    } catch (error) {
      console.error('Erreur lors de la mise à jour du mot de passe :', error);
      res.status(500).json({ status: false, message: 'Erreur lors de la mise à jour du mot de passe' });
    }
  }
};
