import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";
export declare class Emprestimo {
    private usuario;
    private item;
    private dataEmprestimo;
    private dataPrevistaDevolucao;
    constructor(usuario: Usuario, item: ItemAcervo);
    getUsuario(): Usuario;
    getItem(): ItemAcervo;
    getDataEmprestimo(): Date;
    getDataPrevistaDevolucao(): Date;
}
//# sourceMappingURL=Emprestimo.d.ts.map