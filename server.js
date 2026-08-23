const express = require('express');
const usuariosRoutes = require('./routes/usuariosRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        mensagem: 'API Connect funcionando!'
    });
});

app.use(usuariosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});