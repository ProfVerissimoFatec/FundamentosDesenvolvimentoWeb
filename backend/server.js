const express = require('express');
const cors = require('cors'); // <--- importar o CORS

const app = express();
const produtosRouter = require('./produtos');

// 🔧 Habilitar CORS para permitir o acesso do front-end
app.use(cors());

// Middleware para JSON
app.use(express.json());

// Rotas
app.use('/produtos', produtosRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
