// init-db.js
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./auth.db');

db.serialize(() => {
  // Cria tabela de usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );
  `);

  // Apaga usuário de teste se já existir (só pra não duplicar)
  db.run(`DELETE FROM users WHERE email = ?`, ['teste@exemplo.com'], (err) => {
    if (err) console.error(err);
  });

  // Insere usuário de teste
  db.run(
    `INSERT INTO users (email, password) VALUES (?, ?)`,
    ['teste@exemplo.com', '123456'],
    (err) => {
      if (err) {
        console.error('Erro inserindo usuário de teste:', err.message);
      } else {
        console.log('Usuário de teste criado: teste@exemplo.com / 123456');
      }
    }
  );
});

db.close();
