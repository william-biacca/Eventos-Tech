const express = require('express');
const app = express();
const eventosRoutes = require('./routes/eventosRoutes');

app.use(express.json());

app.use('/eventos', eventosRoutes);

app.listen(3000, ()=>{
    console.log('Servidor rodando em http://localhost:3000/eventos');
});