const express = require('express');
const router = express.Router();
const db = require('./db');
// Listar todos os produtos
router.get('/', (req, res) => {
db.all('SELECT * FROM produtos', [], (err, rows) => {
if (err) return res.status(500).json({ erro: err.message });
res.json(rows);
});
});
// Consultar um produto por ID
router.get('/:id', (req, res) => {
db.get('SELECT * FROM produtos WHERE id = ?', [req.params.id], (err, row) => {
if (err) return res.status(500).json({ erro: err.message });
if (!row) return res.status(404).json({ erro: 'Produto não encontrado' });
res.json(row);
});
});
// Incluir novo produto
router.post('/', (req, res) => {
const { nome, preco, estoque } = req.body;
db.run('INSERT INTO produtos (nome, preco, estoque) VALUES (?, ?, ?)', [nome, preco, estoque], function(err) {
if (err) return res.status(500).json({ erro: err.message });
res.status(201).json({ id: this.lastID, nome, preco });
});
});
// Alterar produto
router.put('/:id', (req, res) => {
const { nome, preco, estoque } = req.body;
db.run('UPDATE produtos SET nome = ?, preco=?, estoque = ? WHERE id = ?', [nome, preco,estoque, req.params.id], function(err) {
if (err) return res.status(500).json({ erro: err.message });
if (this.changes === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
res.json({ id: req.params.id, nome, preco, estoque });
});
});
// Excluir produto
router.delete('/:id', (req, res) => {
db.run('DELETE FROM produtos WHERE id = ?', [req.params.id], function(err) {
if (err) return res.status(500).json({ erro: err.message });
if (this.changes === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
res.json({ mensagem: 'Produto excluído com sucesso' });
});
});
module.exports = router;
``
