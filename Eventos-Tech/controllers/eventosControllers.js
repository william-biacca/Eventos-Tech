const eventosModel = require('../models/eventosModel');

//Read (get/eventos) - buscar todos
exports.getUsers = async (req, res) => {
    try {
        const eventos = await eventosModel.findAll();
        res.json(eventos);
    } catch (err) {
        console.error('Erro ao buscar eventos: ', err);
        res.status(500).json({ error: 'Erro interno ao buscar eventos'});
    }
};

//buscar por nome
exports.buscarPorNome = async (req, res) => {
    const nome = req.params.nomeEvento;
    try {
        const eventos = await eventosModel.findByName(nome);
        res.json(eventos);
    } catch (err) {
        res.status(500).json({ error: "Erro ao buscar por nome" });
    }
};

//buscar por id
exports.getUsersById = async (req, res) => {
    const { idEvento } = req.params;

    try {
        const eventos = await eventosModel.findById(idEvento);
        if (!eventos) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json(eventos);
    } catch (err) {
        console.error('Erro ao buscar evento por id:', err);
        res.status(500).json({ error: 'Erro interno ao buscar evento por id' });
    }
};

//Create (Post/eventos) - criar novo
exports.createUser = async(req, res)=>{
    const {nome, organizador, data_evento, capacidade, tipo, descricao} = req.body;
    //validar os campos que são obrigatórios
    if(!nome || !organizador || !data_evento){
        return res.status(400).json({ error: "Os campos nome, organizador e data_evento são obrigatórios"})
    }
    try{
        const novoEvento = await eventosModel.create(nome, organizador, data_evento, capacidade, tipo, descricao);
        res.status(201).json(novoEvento)
    } catch(err){
        console.error('Erro ao criar evento', err);
        res.status(500).json({error: "Erro interno ao criar evento", details: err.message})
    }
};

//Update (Put/eventos/:idEvento) - Atualizar Existente
exports.updateUser = async (req, res) => { 
    const idEvento = req.params.idEvento; // Captura ID da URL 
    const {nome, organizador, data_evento, capacidade, tipo, descricao} = req.body; // Captura os novos dados     
    // Validação mínima
    if (!nome || !organizador || !data_evento) { 
        return res.status(400).json({ error: 'Os campos nome, organizador e data_evento são necessários para atualização.' }); 
    }

    try { 
        // Passamos o ID e os novos campos para o Model
        const eventoAtualizado = await eventosModel.update(idEvento, nome, organizador, data_evento, capacidade, tipo, descricao);          
        if (!eventoAtualizado) { 
            return res.status(404).json({ error: 'Evento não encontrado.' }); 
        } 

        res.json(eventoAtualizado);  
    } catch (err) { 
        console.error('Erro ao atualizar evento:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar evento', details: err.message }); 
    } 
};

//Delete (del/eventos/:idEvento) - Deletar evento
exports.deleteUser = async(req, res)=>{
    const idEvento = req.params.idEvento;

    try{
        const eventoDeletedo = await eventosModel.delete(idEvento);
        if(!eventoDeletedo){
            return res.status(404).json({ error: "Evento não encontrado para exclusão"})
        }
        res.json({ message: "Evento removido com sucesso", evento: eventoDeletedo});
    } catch(err){
        console.error("Erro ao deletar evento", err);
        res.status(500).json({ error: "Erro interno ao deletar evento", details: err.message})
    }
};