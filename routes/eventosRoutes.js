const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventosControllers');

// Listar todos os eventos
router.get('/', async (req, res) => {
    try {
        const eventos = await eventoController.findAll();
        res.json(eventos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Criar novo evento
router.post('/', async (req, res) => {
    try {
        const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;
        const evento = await eventoController.create(nome, organizador, data_evento, capacidade, tipo, descricao);
        res.status(201).json(evento);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Buscar por nome
router.get('/buscar/nome/:nomeEvento', async (req, res) => {
    try {
        const eventos = await eventoController.findByName(req.params.nomeEvento);
        res.json(eventos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Buscar por ID (rota genérica - COLOCAR POR ÚLTIMO entre GET)
router.get('/:idEvento', async (req, res) => {
    try {
        const evento = await eventoController.findById(req.params.idEvento);
        if (!evento) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json(evento);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Atualizar evento
router.put('/:idEvento', async (req, res) => {
    try {
        const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;
        const evento = await eventoController.update(req.params.idEvento, nome, organizador, data_evento, capacidade, tipo, descricao);
        if (!evento) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json(evento);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Deletar evento
router.delete('/:idEvento', async (req, res) => {
    try {
        const evento = await eventoController.delete(req.params.idEvento);
        if (!evento) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json({ message: 'Evento deletado com sucesso', evento });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;