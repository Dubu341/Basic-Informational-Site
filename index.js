const http = require("node:http");
const fs = require("node:fs");

const routes = {
  "/": "./index.html",
  "/about": "./about.html",
  "/contact-me": "./contact-me.html",
};

const server = http.createServer((request, response) => {
  const file = routes[request.url];
  const status = file ? 200 : 404;

  fs.readFile(file || "./404.html", "utf-8", (error, data) => {
    if (error) {
      response.writeHead(500, { "Content-Type": "text/plain" });
      response.end("Server error");
      return;
    }

    response.writeHead(status, { "Content-Type": "text/html" });
    response.end(data);
  });
});

server.listen(8080);
