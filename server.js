const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Docker is working 🚀");
});

server.listen(3000);
