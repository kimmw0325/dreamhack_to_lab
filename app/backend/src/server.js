const express = require("express");
const { db, initDatabase } = require("./db/database");

const app = express();

initDatabase();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Dreamhack to Lab server is running");
});

app.get("/health/db", (req, res) => {
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
    .all();

  res.json({
    ok: true,
    tables: tables.map((table) => table.name),
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
