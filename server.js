import express from 'express';
import http from 'http';

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(express.static('./public'));

// testing route
app.get('/', (req, res) => {
  return res.sendFile('./public/index.html');
});

server.listen(8000, () => {
  console.log('Server listening on port:8000');
});
