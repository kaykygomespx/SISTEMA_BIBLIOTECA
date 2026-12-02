import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";
import { Emprestimo } from "./Emprestimo";
export declare class Biblioteca {
    private usuarios;
    private itens;
    private emprestimos;
    cadastrarUsuario(usuario: Usuario): void;
    cadastrarItem(item: ItemAcervo): void;
    emprestar(matricula: string, codigo: string): Emprestimo;
    devolver(codigo: string): void;
    itensDisponiveis(): ItemAcervo[];
}
//# sourceMappingURL=Biblioteca.d.ts.map