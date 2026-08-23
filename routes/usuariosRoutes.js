const express = require('express');
const router = express.Router();

const {
    listarUsuarios,
    buscarUsuarioPorId,
    cadastrarUsuario,
    atualizarUsuario,
    excluirUsuario
} = require('../controllers/usuariosController');

router.get('/usuarios', listarUsuarios);
router.get('/usuarios/:id', buscarUsuarioPorId);
router.post('/usuarios', cadastrarUsuario);
router.put('/usuarios/:id', atualizarUsuario);
router.delete('/usuarios/:id', excluirUsuario);

module.exports = router;