const pool = require('../db');

// GET (lista todos os eventos)
exports.findAll = async () => {
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos ORDER BY id';
    const result = await pool.query(text);
    return result.rows;
};

// GET (buscar evento por ID)
exports.findById = async (id) => {
    const text = 'SELECT * FROM eventos WHERE id = $1';
    const result = await pool.query(text, [id]);
    return result.rows[0]; // Retorna apenas o objeto do evento
};

// GET (buscar evento por nome - parcial/case-insensitive)
exports.findByName = async (nome) => {
    const text = 'SELECT * FROM eventos WHERE nome ILIKE $1';
    const result = await pool.query(text, [`%${nome}%`]);
    return result.rows;
};

// GET (buscar evento por nome ou tipo - filtro genérico)
exports.findByFilter = async (filtro) => {
    const text = 'SELECT * FROM eventos WHERE nome ILIKE $1 OR tipo ILIKE $1';
    const result = await pool.query(text, [`%${filtro}%`]);
    return result.rows;
};

// POST (criar novo evento)
exports.create = async (nome, organizador, data_evento, capacidade, tipo, descricao) => {
    const text = `INSERT INTO eventos (nome, organizador, data_evento, capacidade, tipo, descricao) 
    VALUES ($1, $2, $3, $4, $5, $6) 
    RETURNING *`;
    const values = [nome, organizador, data_evento, capacidade, tipo, descricao];
    const result = await pool.query(text, values);
    return result.rows[0];
};

// PUT (atualizar evento)
exports.update = async (id, nome, organizador, data_evento, capacidade, tipo, descricao) => {
    const text = `UPDATE eventos 
    SET nome = $1, organizador = $2, data_evento = $3, capacidade = $4, tipo = $5, descricao = $6
    WHERE id = $7   
    RETURNING *`;
    const values = [nome, organizador, data_evento, capacidade, tipo, descricao, id];
    const result = await pool.query(text, values);
    return result.rows[0];
};

// DELETE (deletar evento)
exports.delete = async (id) => {
    const text = 'DELETE FROM eventos WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
};