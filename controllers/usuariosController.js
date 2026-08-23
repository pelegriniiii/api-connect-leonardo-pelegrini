const { usuarios, getProximoId } = require('../data/usuarios');

function listarUsuarios(req, res) {
    return res.status(200).json({ data: usuarios });
}

function buscarUsuarioPorId(req, res) {
    const id = Number(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    return res.status(200).json({ data: usuario });
}

function cadastrarUsuario(req, res) {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios.'
        });
    }

    const novoUsuario = {
        id: getProximoId(),
        nome,
        email
    };

    usuarios.push(novoUsuario);

    return res.status(201).json({ data: novoUsuario });
}

function atualizarUsuario(req, res) {
    const id = Number(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios.'
        });
    }

    usuario.nome = nome;
    usuario.email = email;

    return res.status(200).json({ data: usuario });
}

function excluirUsuario(req, res) {
    const id = Number(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    usuarios.splice(index, 1);

    return res.status(204).send();
}

module.exports = {
    listarUsuarios,
    buscarUsuarioPorId,
    cadastrarUsuario,
    atualizarUsuario,
    excluirUsuario
};