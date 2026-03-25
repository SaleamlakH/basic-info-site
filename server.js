const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

const sendFileErrHandler = (err, res, next) => {
  if (!err) return;

  if (err.code === "ENOENT") {
    res.status(404).send("404, couldn't find the page");
    return;
  }

  next(err);
};

app.get("/", (req, res, next) => {
  const filePath = path.join(process.cwd(), "index.html");
  res.sendFile(filePath, (err) => sendFileErrHandler(err, res, next));
});

app.get("/about", (req, res, next) => {
  const filePath = path.join(process.cwd(), "about.html");
  res.sendFile(filePath, (err) => sendFileErrHandler(err, res, next));
});

app.get("/contact", (req, res, next) => {
  const filePath = path.join(process.cwd(), "contact.html");
  res.sendFile(filePath, (err) => sendFileErrHandler(err, res, next));
});

// 404 handler
app.use((req, res) => {
  const filePath = path.join(process.cwd(), "404.html");
  res.status(404).sendFile(filePath);
});

// sever error handler
app.use((err, req, res, next) => {
  res.status(500).send("Internal Sever Error");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
