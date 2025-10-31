const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./produtos.db');

// Criação da tabela se não existir
db.serialize(() => {
  db.run(`DROP TABLE IF EXISTS produtos`);
  db.run(`
    CREATE TABLE produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      preco REAL NOT NULL,
      estoque INTEGER NOT NULL
    )
  `);
});


module.exports = db;
