"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
const Emprestimo_1 = require("./Emprestimo");
const ItemIndisponivelException_1 = require("./ItemIndisponivelException");
const UsuarioBloqueadoException_1 = require("./UsuarioBloqueadoException");
const ItemNaoEncontradoException_1 = require("./ItemNaoEncontradoException");
const UsuarioNaoEncontradoException_1 = require("./UsuarioNaoEncontradoException");
const BibliotecaException_1 = require("./BibliotecaException");
class Biblioteca {
    constructor() {
        this.usuarios = [];
        this.itens = [];
        this.emprestimos = [];
    }
    cadastrarUsuario(usuario) {
        this.usuarios.push(usuario);
    }
    cadastrarItem(item) {
        this.itens.push(item);
    }
    emprestar(matricula, codigo) {
        const usuario = this.usuarios.find(u => u.getMatricula() === matricula);
        const item = this.itens.find(i => i.getCodigo() === codigo);
        if (!usuario) {
            throw new UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException(matricula);
        }
        if (!item) {
            throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigo);
        }
        if (usuario.estaBloqueado()) {
            throw new UsuarioBloqueadoException_1.UsuarioBloqueadoException(matricula);
        }
        if (!item.estaDisponivel()) {
            throw new ItemIndisponivelException_1.ItemIndisponivelException(codigo);
        }
        const emprestimo = new Emprestimo_1.Emprestimo(usuario, item);
        item.marcarComoEmprestado();
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }
    devolver(codigo) {
        const indice = this.emprestimos.findIndex(e => e.getItem().getCodigo() === codigo);
        if (indice === -1) {
            throw new BibliotecaException_1.BibliotecaException(`Não existe empréstimo ativo para o item ${codigo}.`);
        }
        const emprestimo = this.emprestimos[indice];
        if (!emprestimo) {
            throw new BibliotecaException_1.BibliotecaException(`Empréstimo do item ${codigo} não encontrado.`);
        }
        emprestimo.getItem().marcarComoDevolvido();
        this.emprestimos.splice(indice, 1);
    }
    itensDisponiveis() {
        return this.itens.filter(item => item.estaDisponivel());
    }
}
exports.Biblioteca = Biblioteca;
//# sourceMappingURL=Biblioteca.js.map