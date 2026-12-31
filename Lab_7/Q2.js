const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.end("hello world");
  } else if (req.url == "/home") {
    res.end("This is home page");
  } else if (req.url == "/about") {
    res.end("This is about page");
  } else if (req.url == "/contact") {
    res.end("This is contact page");
  } else {
    res.end("page not found");
  }
});

server.listen(3000, () => {
  console.log("Server is Runing Port @3000");
});
