const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventosControllers');

// Rotas específicas devem vir ANTES de rotas genéricas
router.get('/buscar/nome/:nomeEvento', eventoController.buscarPorNome);

router.get('/buscar/id/:idEvento', eventoController.getUsersById);

// Rotas genéricas
router.get('/', eventoController.getUsers);

router.post('/', eventoController.createUser);

router.put('/:idEvento', eventoController.updateUser);

router.delete('/:idEvento', eventoController.deleteUser);

module.exports = router;