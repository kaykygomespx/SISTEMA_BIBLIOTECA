
import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";

export class Emprestimo {

    private usuario: Usuario;
    private item: ItemAcervo;
    private dataEmprestimo: Date;
    private dataPrevistaDevolucao: Date;

    constructor(usuario: Usuario, item: ItemAcervo) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = new Date();

        this.dataPrevistaDevolucao = new Date();
        this.dataPrevistaDevolucao.setDate(
            this.dataEmprestimo.getDate() + item.prazoEmprestimoDias()
        );
    }

    public getUsuario(): Usuario {
        return this.usuario;
    }

    public getItem(): ItemAcervo {
        return this.item;
    }

    public getDataEmprestimo(): Date {
        return this.dataEmprestimo;
    }

    public getDataPrevistaDevolucao(): Date {
        return this.dataPrevistaDevolucao;
    }

}
