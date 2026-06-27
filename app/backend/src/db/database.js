const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

const dbPath = path.join(__dirname, "../../data/app.db");
const schemaPath = path.join(__dirname, "schema.sql");

const db = new Database(dbPath);

function initDatabase() {
  db.pragma("foreign_keys = ON");

  const schema = fs.readFileSync(schemaPath, "utf8");
  db.exec(schema);

  console.log(`SQLite database initialized at ${dbPath}`);
}

module.exports = {
  db,
  initDatabase,
};
