const path = require("node:path");
const express = require("express");

const app = express();
const port = process.env.PORT || 5000;
const clientDirectory = path.join(__dirname, "client", "dist");

app.disable("x-powered-by");

if (process.env.NODE_ENV === "production") {
  app.use(express.static(clientDirectory));
  app.get(["/", "/datos", "/registrado"], (_req, res) => {
    res.sendFile(path.join(clientDirectory, "index.html"));
  });
} else {
  app.get("/", (_req, res) => res.send("API Running"));
}

app.listen(port, () => console.log(`Server running on port ${port}`));
