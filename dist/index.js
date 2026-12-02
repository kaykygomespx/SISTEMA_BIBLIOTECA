"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Biblioteca_1 = require("./Biblioteca");
const Usuario_1 = require("./Usuario");
const Livro_1 = require("./Livro");
const DVD_1 = require("./DVD");
const Periodico_1 = require("./Periodico");
const Equipamento_1 = require("./Equipamento");
const ItemIndisponivelException_1 = require("./ItemIndisponivelException");
const UsuarioBloqueadoException_1 = require("./UsuarioBloqueadoException");
const ItemNaoEncontradoException_1 = require("./ItemNaoEncontradoException");
const UsuarioNaoEncontradoException_1 = require("./UsuarioNaoEncontradoException");
const BibliotecaException_1 = require("./BibliotecaException");
const biblioteca = new Biblioteca_1.Biblioteca();
// USUÁRIOS
const usuario1 = new Usuario_1.Usuario("2024-001", "João");
const usuario2 = new Usuario_1.Usuario("2024-002", "Maria");
const usuario3 = new Usuario_1.Usuario("2024-003", "Pedro");
biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuario3);
// ITENS
biblioteca.cadastrarItem(new Livro_1.Livro("L01", "Java Básico"));
biblioteca.cadastrarItem(new Livro_1.Livro("L02", "Programação Orientada a Objetos"));
biblioteca.cadastrarItem(new DVD_1.DVD("D01", "Interestelar"));
biblioteca.cadastrarItem(new DVD_1.DVD("D02", "O Poderoso Chefão"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P01", "Revista Ciência"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P02", "Revista Tecnologia"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E01", "Calculadora"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E02", "Projetor"));
console.log("===== EMPRÉSTIMOS =====");
// TRÊS EMPRÉSTIMOS COM SUCESSO
try {
    biblioteca.emprestar("2024-001", "L01");
    console.log("Livro emprestado com sucesso!");
}
catch (erro) {
    if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("2024-002", "D01");
    console.log("DVD emprestado com sucesso!");
}
catch (erro) {
    if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("2024-003", "P01");
    console.log("Periódico emprestado com sucesso!");
}
catch (erro) {
    if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException) {
        console.log(erro.message);
    }
}
// TESTE: ITEM INDISPONÍVEL
try {
    biblioteca.emprestar("2024-002", "L01");
}
catch (erro) {
    if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException) {
        console.log(erro.message);
    }
}
// TESTE: USUÁRIO NÃO ENCONTRADO
try {
    biblioteca.emprestar("9999-999", "L02");
}
catch (erro) {
    if (erro instanceof UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException) {
        console.log(erro.message);
    }
}
// TESTE: USUÁRIO BLOQUEADO
usuario3.setBloqueado(true);
try {
    biblioteca.emprestar("2024-003", "E01");
}
catch (erro) {
    if (erro instanceof UsuarioBloqueadoException_1.UsuarioBloqueadoException) {
        console.log(erro.message);
    }
}
// TESTE: ITEM NÃO ENCONTRADO
try {
    biblioteca.emprestar("2024-001", "X99");
}
catch (erro) {
    if (erro instanceof ItemNaoEncontradoException_1.ItemNaoEncontradoException) {
        console.log(erro.message);
    }
}
// DUAS DEVOLUÇÕES
console.log("\\n===== DEVOLUÇÕES =====");
try {
    biblioteca.devolver("L01");
    console.log("Livro devolvido com sucesso!");
}
catch (erro) {
    if (erro instanceof BibliotecaException_1.BibliotecaException) {
        console.log(erro.message);
    }
}
try {
    biblioteca.devolver("D01");
    console.log("DVD devolvido com sucesso!");
}
catch (erro) {
    if (erro instanceof BibliotecaException_1.BibliotecaException) {
        console.log(erro.message);
    }
}
// LISTAR ITENS DISPONÍVEIS
console.log("\\n===== ITENS DISPONÍVEIS =====");
biblioteca.itensDisponiveis().forEach(item => {
    console.log(item.getCodigo() + " - " +
        item.getTitulo() + " - " +
        item.prazoEmprestimoDias() + " dias");
});
//# sourceMappingURL=index.js.map