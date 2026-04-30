require('dotenv').config();
const express = require('express');
const path = require('path');
const eventoRoutes = require('./routes/eventosRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Teste direto de rota parametrizada
app.get('/test/:id', (req, res) => {
    res.json({ test: 'OK', id: req.params.id });
});

// Rotas da API (ANTES de static files)
app.use('/eventos', eventoRoutes);

// Servir arquivos estáticos (public) - ANTES do 404
app.use(express.static('public'));

// Tratamento de erros 404
app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
