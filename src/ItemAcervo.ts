
import { Emprestavel } from "./Emprestavel";

export abstract class ItemAcervo implements Emprestavel {

    private codigo: string;
    private titulo: string;
    private disponivel: boolean;

    constructor(codigo: string, titulo: string) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = true;
    }

    public getCodigo(): string {
        return this.codigo;
    }

    public getTitulo(): string {
        return this.titulo;
    }

    public estaDisponivel(): boolean {
        return this.disponivel;
    }

    public marcarComoEmprestado(): void {
        this.disponivel = false;
    }

    public marcarComoDevolvido(): void {
        this.disponivel = true;
    }

    public abstract prazoEmprestimoDias(): number;

}
