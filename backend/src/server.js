// Load Enviroment Variables to process.env (if not present take variables defined in .env file)
require('mandatoryenv').load(['PORT']);
const socketIo = require('socket.io');
const { PORT } = process.env;

// Instantiate an Express Application
const app = require('./app');
const socketIO = require('socket.io');
// Open Server on selected Port
const server = app.listen(
  PORT,
  () => console.info('Server listening on port ', PORT)
);

// Initialiser Socket.IO et lui passer le serveur
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:5173' 
  }
});

// set des utilisateurs connectés
const connectedUsers = [];

io.on('connection', (socket) => {
  socket.on('connected user', (data) => {
    console.info('L utilisateur ', data, ' s est connecté');
    if (!connectedUsers.includes(data))
      connectedUsers.push(data);
    socket.broadcast.emit('connected users changed', connectedUsers);
  });
  socket.on('disconnected user', (data) => {
    console.info('L utilisateur ', data,' s est déconnecté');
    const index = connectedUsers.indexOf(data);
    if (index > -1) {
      connectedUsers.splice(index, 1);
    }
    socket.broadcast.emit('connected users changed', connectedUsers);
  });
  socket.on('get connected users', () => {
    socket.emit('connected users list', connectedUsers);
  });
  socket.on('Message sent', (data) => {
    socket.broadcast.emit('new message', data);
  });
  socket.on('group added', (data) => {
    socket.broadcast.emit('new group', data);
  });
  socket.on('group deleted', (data) => {
    socket.broadcast.emit('group removed', data);
  });
  socket.on('members change', (data) => {
    socket.broadcast.emit('new member list', data);
  });
});

io.emit('server-started', { message: 'Server started' });
