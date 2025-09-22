const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Task Manager Frontend is running!\n');
});

server.listen(3000, () => {
    console.log('Server listening on port 3000');
});

