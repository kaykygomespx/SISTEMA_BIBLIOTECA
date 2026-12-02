
import { Biblioteca } from "./Biblioteca";
import { Usuario } from "./Usuario";

import { Livro } from "./Livro";
import { DVD } from "./DVD";
import { Periodico } from "./Periodico";
import { Equipamento } from "./Equipamento";

import { ItemIndisponivelException } from "./ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./UsuarioNaoEncontradoException";
import { BibliotecaException } from "./BibliotecaException";

const biblioteca = new Biblioteca();

// USUÁRIOS
const usuario1 = new Usuario("2024-001", "João");
const usuario2 = new Usuario("2024-002", "Maria");
const usuario3 = new Usuario("2024-003", "Pedro");

biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuario3);

// ITENS
biblioteca.cadastrarItem(new Livro("L01", "Java Básico"));
biblioteca.cadastrarItem(new Livro("L02", "Programação Orientada a Objetos"));

biblioteca.cadastrarItem(new DVD("D01", "Interestelar"));
biblioteca.cadastrarItem(new DVD("D02", "O Poderoso Chefão"));

biblioteca.cadastrarItem(new Periodico("P01", "Revista Ciência"));
biblioteca.cadastrarItem(new Periodico("P02", "Revista Tecnologia"));

biblioteca.cadastrarItem(new Equipamento("E01", "Calculadora"));
biblioteca.cadastrarItem(new Equipamento("E02", "Projetor"));

console.log("===== EMPRÉSTIMOS =====");

// TRÊS EMPRÉSTIMOS COM SUCESSO
try {
    biblioteca.emprestar("2024-001", "L01");
    console.log("Livro emprestado com sucesso!");

} catch (erro) {
    if (erro instanceof ItemIndisponivelException) {
        console.log(erro.message);
    }
}

try {
    biblioteca.emprestar("2024-002", "D01");
    console.log("DVD emprestado com sucesso!");

} catch (erro) {
    if (erro instanceof ItemIndisponivelException) {
        console.log(erro.message);
    }
}

try {
    biblioteca.emprestar("2024-003", "P01");
    console.log("Periódico emprestado com sucesso!");

} catch (erro) {
    if (erro instanceof ItemIndisponivelException) {
        console.log(erro.message);
    }
}

// TESTE: ITEM INDISPONÍVEL
try {
    biblioteca.emprestar("2024-002", "L01");

} catch (erro) {
    if (erro instanceof ItemIndisponivelException) {
        console.log(erro.message);
    }
}

// TESTE: USUÁRIO NÃO ENCONTRADO
try {
    biblioteca.emprestar("9999-999", "L02");

} catch (erro) {
    if (erro instanceof UsuarioNaoEncontradoException) {
        console.log(erro.message);
    }
}

// TESTE: USUÁRIO BLOQUEADO
usuario3.setBloqueado(true);

try {
    biblioteca.emprestar("2024-003", "E01");

} catch (erro) {
    if (erro instanceof UsuarioBloqueadoException) {
        console.log(erro.message);
    }
}

// TESTE: ITEM NÃO ENCONTRADO
try {
    biblioteca.emprestar("2024-001", "X99");

} catch (erro) {
    if (erro instanceof ItemNaoEncontradoException) {
        console.log(erro.message);
    }
}

// DUAS DEVOLUÇÕES
console.log("\\n===== DEVOLUÇÕES =====");

try {
    biblioteca.devolver("L01");
    console.log("Livro devolvido com sucesso!");

} catch (erro) {
    if (erro instanceof BibliotecaException) {
        console.log(erro.message);
    }
}

try {
    biblioteca.devolver("D01");
    console.log("DVD devolvido com sucesso!");

} catch (erro) {
    if (erro instanceof BibliotecaException) {
        console.log(erro.message);
    }
}

// LISTAR ITENS DISPONÍVEIS
console.log("\\n===== ITENS DISPONÍVEIS =====");

biblioteca.itensDisponiveis().forEach(item => {
    console.log(
        item.getCodigo() + " - " +
        item.getTitulo() + " - " +
        item.prazoEmprestimoDias() + " dias"
    );
});
