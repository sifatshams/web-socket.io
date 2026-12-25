import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// socket.io
io.on('connection', (socket) => {
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });
});

app.use(express.json());
app.use(express.static('./public'));

// testing route
app.get('/', (req, res) => {
  return res.sendFile('./public/index.html');
});

server.listen(8000, () => {
  console.log('Server listening on port:8000');
});
