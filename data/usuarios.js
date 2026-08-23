const usuarios = [
    { id: 1, nome: "João", email: "joao@email.com" },
    { id: 2, nome: "Maria", email: "maria@email.com" }
];

let proximoId = 3;

module.exports = {
    usuarios,
    getProximoId: () => proximoId++
};