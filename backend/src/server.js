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

io.on('connection', (socket) => {
  socket.on('connected user', (data) => {
    console.log('L utilisateur ', data, ' s est connecté');
  });
  socket.on('Message sent', (data) => {
    socket.broadcast.emit('new message', data);
  });
  socket.on('group member changed', (data) => {
    socket.broadcast.emit('refresh memberlist', data);
  });
  socket.on('disconnected user', (data) => {
    console.log('L utilisateur ', data,' s est déconnecté');
  });
});

io.emit('server-started', { message: 'Server started' });
