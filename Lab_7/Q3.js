const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.end("hello world");
  } else if (req.url == "/home") {
    fs.readFile("./Home.html", (err, data) => {
      if (err) {
        res.statusCode = 404;
        res.write("They are Some Error");
        res.end();
      } else {
        res.statusCode = 200;
        res.setHeader("content-type", "text/html");
        res.end(data);
      }
    });
  } else if (req.url == "/about") {
    fs.readFile("./About.html", (err, data) => {
      if (err) {
        res.statusCode = 404;
        res.write("They are Some Error");
        res.end();
      } else {
        res.statusCode = 200;
        res.setHeader("content-type", "text/html");
        res.end(data);
      }
    });
  } else if (req.url == "/about.txt") {
    fs.readFile("./about.txt", (err, data) => {
      if (err) {
        res.statusCode = 404;
        res.write("They are Some Error");
        res.end();
      } else {
        res.statusCode = 200;
        res.setHeader("content-type", "text/html");
        res.end(data);
      }
    });
  }
});

server.listen(3000, () => {
  console.log("Server is Runing Port @3000");
});
