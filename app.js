const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Meu primeiro projeto DevOps rodando 🚀");
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});