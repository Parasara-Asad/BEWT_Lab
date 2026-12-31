const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Hello first Node Server");
  res.end();
});

server.listen(3000, () => {
  console.log("Server is Runing Port @3000");
});
