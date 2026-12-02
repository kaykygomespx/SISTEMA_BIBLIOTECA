
import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";
import { Emprestimo } from "./Emprestimo";

import { ItemIndisponivelException } from "./ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./UsuarioNaoEncontradoException";
import { BibliotecaException } from "./BibliotecaException";

export class Biblioteca {

    private usuarios: Usuario[] = [];
    private itens: ItemAcervo[] = [];
    private emprestimos: Emprestimo[] = [];

    public cadastrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    public cadastrarItem(item: ItemAcervo): void {
        this.itens.push(item);
    }

    public emprestar(matricula: string, codigo: string): Emprestimo {

        const usuario = this.usuarios.find(
            u => u.getMatricula() === matricula
        );

        const item = this.itens.find(
            i => i.getCodigo() === codigo
        );

        if (!usuario) {
            throw new UsuarioNaoEncontradoException(matricula);
        }

        if (!item) {
            throw new ItemNaoEncontradoException(codigo);
        }

        if (usuario.estaBloqueado()) {
            throw new UsuarioBloqueadoException(matricula);
        }

        if (!item.estaDisponivel()) {
            throw new ItemIndisponivelException(codigo);
        }

        const emprestimo = new Emprestimo(usuario, item);

        item.marcarComoEmprestado();

        this.emprestimos.push(emprestimo);

        return emprestimo;
    }

    
public devolver(codigo: string): void {

    const indice = this.emprestimos.findIndex(
        e => e.getItem().getCodigo() === codigo
    );

    if (indice === -1) {
        throw new BibliotecaException(
            `Não existe empréstimo ativo para o item ${codigo}.`
        );
    }

    const emprestimo = this.emprestimos[indice];

    if (!emprestimo) {
        throw new BibliotecaException(
            `Empréstimo do item ${codigo} não encontrado.`
        );
    }

    emprestimo.getItem().marcarComoDevolvido();

    this.emprestimos.splice(indice, 1);
}


    public itensDisponiveis(): ItemAcervo[] {

        return this.itens.filter(
            item => item.estaDisponivel()
        );

    }

}
