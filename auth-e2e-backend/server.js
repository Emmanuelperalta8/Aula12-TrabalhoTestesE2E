// server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Servir frontend estático da pasta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Conexão com o banco SQLite
const db = new sqlite3.Database('./auth.db', (err) => {
  if (err) {
    console.error('Erro ao conectar no banco:', err.message);
  } else {
    console.log('Conectado ao banco SQLite (auth.db)');
  }
});

// Endpoint opcional de saúde da API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API de autenticação rodando' });
});

// Endpoint de login
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validação básica dos campos
  if (!email || !password) {
    return res.status(400).json({ message: 'E-mail e senha são obrigatórios.' });
  }

  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

  db.get(sql, [email, password], (err, row) => {
    if (err) {
      console.error('Erro na consulta ao banco:', err.message);
      return res.status(500).json({ message: 'Erro interno no servidor.' });
    }

    if (!row) {
      // Usuário não encontrado ou senha incorreta
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    // Sucesso
    return res.status(200).json({ message: 'Login efetuado com sucesso!' });
  });
});

// Sobe o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
