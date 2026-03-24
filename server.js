const fs = require("fs");
const http = require("http");

const server = http.createServer((req, res) => {
  const { url } = req;

  res.on("error", (err) => {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("Internal Server Error");
  });

  // routing
  switch (url) {
    case "/":
      return sendPage("./index.html", res);
    case "/about":
      return sendPage("./about.html", res);
    case "/contact":
      return sendPage("./contact.html", res);
    default:
      sendPage("./404.html", res);
  }
});

const sendPage = (path, res) => {
  fs.readFile(path, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("404, Couldn't find the page");
    }

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
};

server.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});
